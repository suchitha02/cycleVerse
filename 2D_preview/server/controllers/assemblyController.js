const Assembly = require("../models/Build"); // Using the updated Assembly model
const Part = require("../models/Part");
const Category = require("../models/Category");
const { sendSuccess } = require("../utils/responseHelper");
const ApiError = require("../utils/ApiError");

class AssemblyController {
  // Create new assembly
  createAssembly = async (req, res, next) => {
    try {
      const { name, parts } = req.body;

      // Validate that all parts exist and are active
      if (parts && parts.length > 0) {
        const partIds = parts.map((p) => p.partId);
        const existingParts = await Part.find({
          _id: { $in: partIds },
          isActive: true,
        });

        if (existingParts.length !== partIds.length) {
          return next(
            new ApiError(
              "One or more parts not found or inactive",
              400,
              "INVALID_PARTS"
            )
          );
        }

        // Validate part positions
        for (const part of parts) {
          if (
            !part.position ||
            typeof part.position.x !== "number" ||
            typeof part.position.y !== "number"
          ) {
            return next(
              new ApiError(
                "Invalid part position data",
                400,
                "INVALID_POSITION"
              )
            );
          }
        }
      }

      const assembly = new Assembly({
        name: name || "My Custom Bike",
        parts: parts || [],
      });

      await assembly.save();
      await assembly.populate("parts.partId");

      sendSuccess(res, assembly, "Assembly created successfully", 201);
    } catch (error) {
      console.error("Create assembly error:", error);
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map((err) => err.message);
        return next(new ApiError(messages.join(", "), 400, "VALIDATION_ERROR"));
      }
      next(new ApiError("Failed to create assembly", 500));
    }
  };

  // Get assembly details
  getAssemblyById = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { includePartDetails = true } = req.query;

      let assembly;
      if (includePartDetails === "true") {
        assembly = await Assembly.findById(id).populate("parts.partId");
      } else {
        assembly = await Assembly.findById(id);
      }

      if (!assembly) {
        return next(
          new ApiError("Assembly not found", 404, "ASSEMBLY_NOT_FOUND")
        );
      }

      // Calculate additional statistics
      const stats = await this.calculateAssemblyStats(assembly);

      sendSuccess(res, {
        ...assembly.toJSON(),
        statistics: stats,
      });
    } catch (error) {
      console.error("Get assembly by ID error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid assembly ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to fetch assembly", 500));
    }
  };

  // Update assembly
  updateAssembly = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { name, parts } = req.body;

      // Find existing assembly
      const existingAssembly = await Assembly.findById(id);
      if (!existingAssembly) {
        return next(
          new ApiError("Assembly not found", 404, "ASSEMBLY_NOT_FOUND")
        );
      }

      // Validate that all parts exist and are active if parts are provided
      if (parts && parts.length > 0) {
        const partIds = parts.map((p) => p.partId);
        const existingParts = await Part.find({
          _id: { $in: partIds },
          isActive: true,
        });

        if (existingParts.length !== partIds.length) {
          return next(
            new ApiError(
              "One or more parts not found or inactive",
              400,
              "INVALID_PARTS"
            )
          );
        }

        // Validate part positions
        for (const part of parts) {
          if (
            !part.position ||
            typeof part.position.x !== "number" ||
            typeof part.position.y !== "number"
          ) {
            return next(
              new ApiError(
                "Invalid part position data",
                400,
                "INVALID_POSITION"
              )
            );
          }
        }
      }

      const updateData = {};
      if (name !== undefined) updateData.name = name;
      if (parts !== undefined) updateData.parts = parts;

      const assembly = await Assembly.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      }).populate("parts.partId");

      sendSuccess(res, assembly, "Assembly updated successfully");
    } catch (error) {
      console.error("Update assembly error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid assembly ID", 400, "INVALID_ID"));
      }
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map((err) => err.message);
        return next(new ApiError(messages.join(", "), 400, "VALIDATION_ERROR"));
      }
      next(new ApiError("Failed to update assembly", 500));
    }
  };

  // Delete assembly
  deleteAssembly = async (req, res, next) => {
    try {
      const { id } = req.params;

      const assembly = await Assembly.findByIdAndDelete(id);

      if (!assembly) {
        return next(
          new ApiError("Assembly not found", 404, "ASSEMBLY_NOT_FOUND")
        );
      }

      sendSuccess(res, null, "Assembly deleted successfully");
    } catch (error) {
      console.error("Delete assembly error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid assembly ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to delete assembly", 500));
    }
  };

  // Get all assemblies with filtering and pagination
  getAllAssemblies = async (req, res, next) => {
    try {
      const {
        limit = 10,
        page = 1,
        sortBy = "updatedAt",
        sortOrder = "desc",
        isComplete,
        minPrice,
        maxPrice,
        search,
      } = req.query;

      let filter = {};

      // Filter by completion status
      if (isComplete !== undefined) {
        filter.isComplete = isComplete === "true";
      }

      // Filter by price range
      if (minPrice || maxPrice) {
        filter.totalPrice = {};
        if (minPrice) filter.totalPrice.$gte = parseFloat(minPrice);
        if (maxPrice) filter.totalPrice.$lte = parseFloat(maxPrice);
      }

      // Search filter
      if (search) {
        filter.name = { $regex: search, $options: "i" };
      }

      // Sorting
      const sortOptions = {};
      const validSortFields = [
        "name",
        "totalPrice",
        "totalWeight",
        "createdAt",
        "updatedAt",
      ];
      const sortField = validSortFields.includes(sortBy) ? sortBy : "updatedAt";
      sortOptions[sortField] = sortOrder === "desc" ? -1 : 1;

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const assemblies = await Assembly.find(filter)
        .populate("parts.partId")
        .limit(parseInt(limit))
        .skip(skip)
        .sort(sortOptions);

      const total = await Assembly.countDocuments(filter);

      // Get assembly statistics
      const stats = await this.getAssemblyStatistics(filter);

      sendSuccess(res, {
        assemblies,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
        filters: {
          isComplete,
          priceRange: { min: minPrice, max: maxPrice },
          search,
          sortBy: sortField,
          sortOrder,
        },
        statistics: stats,
      });
    } catch (error) {
      console.error("Get all assemblies error:", error);
      next(new ApiError("Failed to fetch assemblies", 500));
    }
  };

  // Add part to assembly
  addPartToAssembly = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { partId, position, rotation = 0 } = req.body;

      if (!partId || !position) {
        return next(
          new ApiError(
            "Part ID and position are required",
            400,
            "MISSING_REQUIRED_FIELDS"
          )
        );
      }

      // Validate part exists and is active
      const part = await Part.findOne({ _id: partId, isActive: true });
      if (!part) {
        return next(
          new ApiError("Part not found or inactive", 404, "PART_NOT_FOUND")
        );
      }

      // Find assembly
      const assembly = await Assembly.findById(id);
      if (!assembly) {
        return next(
          new ApiError("Assembly not found", 404, "ASSEMBLY_NOT_FOUND")
        );
      }

      // Check if part of same category already exists, if so replace it
      const existingPartIndex = assembly.parts.findIndex((p) => {
        // We need to populate to check category, or we can find the part and check
        return false; // For now, we'll add logic to handle this
      });

      // For now, just add the part (we can enhance this later to handle category replacement)
      assembly.parts.push({
        partId,
        position,
        rotation,
      });

      await assembly.save();
      await assembly.populate("parts.partId");

      sendSuccess(res, assembly, "Part added to assembly successfully");
    } catch (error) {
      console.error("Add part to assembly error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to add part to assembly", 500));
    }
  };

  // Remove part from assembly
  removePartFromAssembly = async (req, res, next) => {
    try {
      const { id, partId } = req.params;

      const assembly = await Assembly.findById(id);
      if (!assembly) {
        return next(
          new ApiError("Assembly not found", 404, "ASSEMBLY_NOT_FOUND")
        );
      }

      // Remove the part
      const initialLength = assembly.parts.length;
      assembly.parts = assembly.parts.filter(
        (p) => p.partId.toString() !== partId
      );

      if (assembly.parts.length === initialLength) {
        return next(
          new ApiError(
            "Part not found in assembly",
            404,
            "PART_NOT_IN_ASSEMBLY"
          )
        );
      }

      await assembly.save();
      await assembly.populate("parts.partId");

      sendSuccess(res, assembly, "Part removed from assembly successfully");
    } catch (error) {
      console.error("Remove part from assembly error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to remove part from assembly", 500));
    }
  };

  // Update part position in assembly
  updatePartPosition = async (req, res, next) => {
    try {
      const { id, partId } = req.params;
      const { position, rotation } = req.body;

      if (!position) {
        return next(
          new ApiError("Position is required", 400, "MISSING_POSITION")
        );
      }

      const assembly = await Assembly.findById(id);
      if (!assembly) {
        return next(
          new ApiError("Assembly not found", 404, "ASSEMBLY_NOT_FOUND")
        );
      }

      // Find and update the part
      const partIndex = assembly.parts.findIndex(
        (p) => p.partId.toString() === partId
      );
      if (partIndex === -1) {
        return next(
          new ApiError(
            "Part not found in assembly",
            404,
            "PART_NOT_IN_ASSEMBLY"
          )
        );
      }

      assembly.parts[partIndex].position = position;
      if (rotation !== undefined) {
        assembly.parts[partIndex].rotation = rotation;
      }

      await assembly.save();
      await assembly.populate("parts.partId");

      sendSuccess(res, assembly, "Part position updated successfully");
    } catch (error) {
      console.error("Update part position error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to update part position", 500));
    }
  };

  // Clone assembly
  cloneAssembly = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { name } = req.body;

      const originalAssembly = await Assembly.findById(id);
      if (!originalAssembly) {
        return next(
          new ApiError("Assembly not found", 404, "ASSEMBLY_NOT_FOUND")
        );
      }

      const clonedAssembly = new Assembly({
        name: name || `${originalAssembly.name} (Copy)`,
        parts: originalAssembly.parts.map((part) => ({
          partId: part.partId,
          position: { ...part.position },
          rotation: part.rotation,
        })),
      });

      await clonedAssembly.save();
      await clonedAssembly.populate("parts.partId");

      sendSuccess(res, clonedAssembly, "Assembly cloned successfully", 201);
    } catch (error) {
      console.error("Clone assembly error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid assembly ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to clone assembly", 500));
    }
  };

  // Helper method to calculate assembly statistics
  async calculateAssemblyStats(assembly) {
    try {
      const stats = {
        partCount: assembly.parts.length,
        totalPrice: assembly.totalPrice,
        totalWeight: assembly.totalWeight,
        isComplete: assembly.isComplete,
        categoriesUsed: [],
        missingCategories: [],
      };

      // Get all categories
      const allCategories = await Category.find({ isActive: true });
      const categoryNames = allCategories.map((c) => c.name);

      // Get populated parts to analyze categories
      if (assembly.parts.length > 0) {
        const populatedAssembly = await Assembly.findById(
          assembly._id
        ).populate("parts.partId");
        const usedCategories = [
          ...new Set(populatedAssembly.parts.map((p) => p.partId.category)),
        ];

        stats.categoriesUsed = usedCategories;
        stats.missingCategories = categoryNames.filter(
          (cat) => !usedCategories.includes(cat)
        );
      } else {
        stats.missingCategories = categoryNames;
      }

      return stats;
    } catch (error) {
      console.error("Error calculating assembly stats:", error);
      return {
        partCount: assembly.parts.length,
        totalPrice: assembly.totalPrice,
        totalWeight: assembly.totalWeight,
        isComplete: assembly.isComplete,
      };
    }
  }

  // Helper method to get assembly statistics
  async getAssemblyStatistics(filter = {}) {
    try {
      const pipeline = [
        { $match: filter },
        {
          $group: {
            _id: null,
            totalAssemblies: { $sum: 1 },
            completeAssemblies: {
              $sum: { $cond: [{ $eq: ["$isComplete", true] }, 1, 0] },
            },
            avgPrice: { $avg: "$totalPrice" },
            minPrice: { $min: "$totalPrice" },
            maxPrice: { $max: "$totalPrice" },
            avgWeight: { $avg: "$totalWeight" },
            avgPartCount: { $avg: { $size: "$parts" } },
          },
        },
      ];

      const stats = await Assembly.aggregate(pipeline);
      return stats.length > 0
        ? stats[0]
        : {
            totalAssemblies: 0,
            completeAssemblies: 0,
            avgPrice: 0,
            minPrice: 0,
            maxPrice: 0,
            avgWeight: 0,
            avgPartCount: 0,
          };
    } catch (error) {
      console.error("Error getting assembly statistics:", error);
      return {};
    }
  }
}

module.exports = new AssemblyController();
