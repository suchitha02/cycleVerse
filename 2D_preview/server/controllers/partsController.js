const Part = require("../models/Part");
const Category = require("../models/Category");
const { sendSuccess } = require("../utils/responseHelper");
const ApiError = require("../utils/ApiError");

class PartsController {
  // Get all categories
  getCategories = async (req, res, next) => {
    try {
      const { includeInactive = false } = req.query;

      let filter = {};
      if (includeInactive !== "true") {
        filter.isActive = true;
      }

      const categories = await Category.find(filter).sort({ sortOrder: 1 });

      sendSuccess(res, categories);
    } catch (error) {
      console.error("Get categories error:", error);
      next(new ApiError("Failed to fetch categories", 500));
    }
  };

  // Get parts by category
  getPartsByCategory = async (req, res, next) => {
    try {
      const { categoryId } = req.params;
      const { includeInactive = false, limit = 50, page = 1 } = req.query;

      // Handle virtual wheel categories
      if (categoryId === "front-wheels" || categoryId === "back-wheels") {
        return this.getWheelParts(req, res, next, categoryId);
      }

      // Handle virtual supporter categories
      if (
        categoryId === "front-supporters" ||
        categoryId === "back-supporters"
      ) {
        return this.getSupporterParts(req, res, next, categoryId);
      }

      // Validate category exists
      const category = await Category.findOne({
        $or: [{ _id: categoryId }, { name: categoryId }],
      });

      if (!category) {
        return next(
          new ApiError("Category not found", 404, "CATEGORY_NOT_FOUND")
        );
      }

      let filter = { category: category.name };
      if (includeInactive !== "true") {
        filter.isActive = true;
      }

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const parts = await Part.find(filter)
        .limit(parseInt(limit))
        .skip(skip)
        .sort({ name: 1 });

      const total = await Part.countDocuments(filter);

      sendSuccess(res, {
        category: category,
        parts,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      });
    } catch (error) {
      console.error("Get parts by category error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid category ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to fetch parts for category", 500));
    }
  };

  // Get wheel parts for virtual categories
  getWheelParts = async (req, res, next, wheelType) => {
    try {
      const fs = require("fs");
      const path = require("path");

      const wheelPath = path.join(
        __dirname,
        "../public/images/parts",
        wheelType
      );

      if (!fs.existsSync(wheelPath)) {
        return next(
          new ApiError(
            "Wheel category not found",
            404,
            "WHEEL_CATEGORY_NOT_FOUND"
          )
        );
      }

      const files = fs.readdirSync(wheelPath);
      const imageFiles = files.filter(
        (file) =>
          file.toLowerCase().endsWith(".png") ||
          file.toLowerCase().endsWith(".jpg") ||
          file.toLowerCase().endsWith(".jpeg")
      );

      const wheels = imageFiles.map((file) => {
        const name = path.parse(file).name;
        return {
          _id: `wheel_${wheelType}_${name}`,
          name: name.replace(/-removebg-preview/g, "").replace(/_/g, " "),
          category: "wheels",
          imageUrl: `/images/parts/${wheelType}/${encodeURIComponent(file)}`,
          price: 150, // Default price for wheels
          weight: 1.2, // Default weight for wheels
          wheelType: wheelType,
        };
      });

      sendSuccess(res, {
        category: {
          _id: wheelType,
          name: wheelType,
          displayName:
            wheelType === "front-wheels" ? "Front Wheels" : "Back Wheels",
        },
        parts: wheels,
        pagination: {
          page: 1,
          limit: 50,
          total: wheels.length,
          pages: 1,
        },
      });
    } catch (error) {
      console.error("Get wheel parts error:", error);
      next(new ApiError("Failed to fetch wheel parts", 500));
    }
  };

  // Get supporter parts for virtual categories
  getSupporterParts = async (req, res, next, supporterType) => {
    try {
      const fs = require("fs");
      const path = require("path");

      const supporterPath = path.join(
        __dirname,
        "../public/images/parts",
        supporterType
      );

      if (!fs.existsSync(supporterPath)) {
        return next(
          new ApiError(
            "Supporter category not found",
            404,
            "SUPPORTER_CATEGORY_NOT_FOUND"
          )
        );
      }

      const files = fs.readdirSync(supporterPath);
      const imageFiles = files.filter(
        (file) =>
          file.toLowerCase().endsWith(".png") ||
          file.toLowerCase().endsWith(".jpg") ||
          file.toLowerCase().endsWith(".jpeg")
      );

      const supporters = imageFiles.map((file) => {
        const name = path.parse(file).name;
        return {
          _id: `supporter_${supporterType}_${name}`,
          name: name.replace(/-removebg-preview/g, "").replace(/_/g, " "),
          category: "supporters",
          imageUrl: `/images/parts/${supporterType}/${encodeURIComponent(
            file
          )}`,
          price: 75, // Default price for supporters
          weight: 0.5, // Default weight for supporters
          supporterType: supporterType,
        };
      });

      sendSuccess(res, {
        category: {
          _id: supporterType,
          name: supporterType,
          displayName:
            supporterType === "front-supporters"
              ? "Front Supporters"
              : "Back Supporters",
        },
        parts: supporters,
        pagination: {
          page: 1,
          limit: 50,
          total: supporters.length,
          pages: 1,
        },
      });
    } catch (error) {
      console.error("Get supporter parts error:", error);
      next(new ApiError("Failed to fetch supporter parts", 500));
    }
  };

  // Get specific part details
  getPartById = async (req, res, next) => {
    try {
      const { id } = req.params;

      const part = await Part.findById(id);
      if (!part) {
        return next(new ApiError("Part not found", 404, "PART_NOT_FOUND"));
      }

      // Get category information
      const category = await Category.findOne({ name: part.category });

      sendSuccess(res, {
        ...part.toJSON(),
        categoryInfo: category,
      });
    } catch (error) {
      console.error("Get part by ID error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid part ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to fetch part", 500));
    }
  };

  // Create a new part
  createPart = async (req, res, next) => {
    try {
      const {
        name,
        category,
        modelVariations,
        imageUrl,
        specifications,
        position,
        dimensions,
        price,
        weight,
      } = req.body;

      // Validate required fields
      if (!name || !category || !imageUrl) {
        return next(
          new ApiError(
            "Name, category, and imageUrl are required",
            400,
            "VALIDATION_ERROR"
          )
        );
      }

      // Check if category exists
      const categoryExists = await Category.findOne({ name: category });
      if (!categoryExists) {
        return next(
          new ApiError("Category does not exist", 400, "INVALID_CATEGORY")
        );
      }

      // Check if part with same name and category already exists
      const existingPart = await Part.findOne({
        name,
        category,
        isActive: true,
      });
      if (existingPart) {
        return next(
          new ApiError(
            "Part with this name already exists in this category",
            409,
            "DUPLICATE_PART"
          )
        );
      }

      // Get default positioning for category
      const defaultPosition = this.getDefaultPositioning(category);

      const part = new Part({
        name,
        category,
        modelVariations: modelVariations || [name],
        imageUrl,
        specifications: specifications || {},
        position: position || defaultPosition.position,
        dimensions: dimensions || defaultPosition.dimensions,
        price: price || 0,
        weight: weight || 0,
        isActive: true,
      });

      await part.save();

      // Update category part count
      await this.updateCategoryPartCount(category);

      sendSuccess(res, part, "Part created successfully", 201);
    } catch (error) {
      console.error("Create part error:", error);
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map((err) => err.message);
        return next(new ApiError(messages.join(", "), 400, "VALIDATION_ERROR"));
      }
      next(new ApiError("Failed to create part", 500));
    }
  };

  // Update a part
  updatePart = async (req, res, next) => {
    try {
      const { id } = req.params;
      const updateData = { ...req.body };

      // Remove fields that shouldn't be updated directly
      delete updateData._id;
      delete updateData.createdAt;
      delete updateData.__v;

      // Find the current part
      const currentPart = await Part.findById(id);
      if (!currentPart) {
        return next(new ApiError("Part not found", 404, "PART_NOT_FOUND"));
      }

      // If category is being changed, validate it exists
      if (updateData.category && updateData.category !== currentPart.category) {
        const categoryExists = await Category.findOne({
          name: updateData.category,
        });
        if (!categoryExists) {
          return next(
            new ApiError("Category does not exist", 400, "INVALID_CATEGORY")
          );
        }
      }

      // Update the part
      const updatedPart = await Part.findByIdAndUpdate(
        id,
        { ...updateData, updatedAt: new Date() },
        { new: true, runValidators: true }
      );

      // If category changed, update part counts
      if (updateData.category && updateData.category !== currentPart.category) {
        await this.updateCategoryPartCount(currentPart.category);
        await this.updateCategoryPartCount(updateData.category);
      }

      sendSuccess(res, updatedPart, "Part updated successfully");
    } catch (error) {
      console.error("Update part error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid part ID", 400, "INVALID_ID"));
      }
      if (error.name === "ValidationError") {
        const messages = Object.values(error.errors).map((err) => err.message);
        return next(new ApiError(messages.join(", "), 400, "VALIDATION_ERROR"));
      }
      next(new ApiError("Failed to update part", 500));
    }
  };

  // Delete a part (soft delete by default)
  deletePart = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { permanent } = req.query;

      const part = await Part.findById(id);
      if (!part) {
        return next(new ApiError("Part not found", 404, "PART_NOT_FOUND"));
      }

      if (permanent === "true") {
        // Permanent delete
        await Part.findByIdAndDelete(id);
        await this.updateCategoryPartCount(part.category);
        sendSuccess(res, null, "Part permanently deleted");
      } else {
        // Soft delete
        const updatedPart = await Part.findByIdAndUpdate(
          id,
          { isActive: false, updatedAt: new Date() },
          { new: true }
        );
        await this.updateCategoryPartCount(part.category);
        sendSuccess(res, updatedPart, "Part deactivated successfully");
      }
    } catch (error) {
      console.error("Delete part error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid part ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to delete part", 500));
    }
  };

  // Restore a soft-deleted part
  restorePart = async (req, res, next) => {
    try {
      const { id } = req.params;

      const part = await Part.findById(id);
      if (!part) {
        return next(new ApiError("Part not found", 404, "PART_NOT_FOUND"));
      }

      if (part.isActive) {
        return next(
          new ApiError("Part is already active", 400, "PART_ALREADY_ACTIVE")
        );
      }

      const restoredPart = await Part.findByIdAndUpdate(
        id,
        { isActive: true, updatedAt: new Date() },
        { new: true }
      );

      await this.updateCategoryPartCount(part.category);

      sendSuccess(res, restoredPart, "Part restored successfully");
    } catch (error) {
      console.error("Restore part error:", error);
      if (error.name === "CastError") {
        return next(new ApiError("Invalid part ID", 400, "INVALID_ID"));
      }
      next(new ApiError("Failed to restore part", 500));
    }
  };

  // Get all parts with filtering and pagination
  getAllParts = async (req, res, next) => {
    try {
      const {
        category,
        search,
        limit = 50,
        page = 1,
        includeInactive = false,
        sortBy = "name",
        sortOrder = "asc",
        minPrice,
        maxPrice,
        minWeight,
        maxWeight,
      } = req.query;

      let filter = {};

      // Active/inactive filter
      if (includeInactive !== "true") {
        filter.isActive = true;
      }

      // Category filter
      if (category) {
        filter.category = category;
      }

      // Search filter
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { "specifications.brand": { $regex: search, $options: "i" } },
          { "specifications.material": { $regex: search, $options: "i" } },
          { modelVariations: { $regex: search, $options: "i" } },
        ];
      }

      // Price range filter
      if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = parseFloat(minPrice);
        if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
      }

      // Weight range filter
      if (minWeight || maxWeight) {
        filter.weight = {};
        if (minWeight) filter.weight.$gte = parseFloat(minWeight);
        if (maxWeight) filter.weight.$lte = parseFloat(maxWeight);
      }

      // Sorting
      const sortOptions = {};
      const validSortFields = [
        "name",
        "price",
        "weight",
        "createdAt",
        "updatedAt",
      ];
      const sortField = validSortFields.includes(sortBy) ? sortBy : "name";
      sortOptions[sortField] = sortOrder === "desc" ? -1 : 1;

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const parts = await Part.find(filter)
        .limit(parseInt(limit))
        .skip(skip)
        .sort(sortOptions);

      const total = await Part.countDocuments(filter);

      // Get category statistics
      const categoryStats = await this.getCategoryStatistics(filter);

      sendSuccess(res, {
        parts,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
        filters: {
          category,
          search,
          includeInactive,
          sortBy: sortField,
          sortOrder,
          priceRange: { min: minPrice, max: maxPrice },
          weightRange: { min: minWeight, max: maxWeight },
        },
        statistics: categoryStats,
      });
    } catch (error) {
      console.error("Get all parts error:", error);
      next(new ApiError("Failed to fetch parts", 500));
    }
  };

  // Helper method to get default positioning for a category
  getDefaultPositioning(category) {
    const positions = {
      frame: { x: 400, y: 300, zIndex: 1, width: 200, height: 150 },
      wheels: { x: 200, y: 450, zIndex: 2, width: 80, height: 80 },
      handlebars: { x: 350, y: 200, zIndex: 3, width: 120, height: 40 },
      saddle: { x: 500, y: 250, zIndex: 3, width: 80, height: 30 },
      brakes: { x: 300, y: 350, zIndex: 4, width: 40, height: 40 },
      tyres: { x: 200, y: 450, zIndex: 2, width: 80, height: 80 },
      accessories: { x: 450, y: 350, zIndex: 4, width: 60, height: 60 },
    };

    return {
      position: {
        x: positions[category]?.x || 400,
        y: positions[category]?.y || 300,
        zIndex: positions[category]?.zIndex || 1,
      },
      dimensions: {
        width: positions[category]?.width || 100,
        height: positions[category]?.height || 100,
      },
    };
  }

  // Helper method to update category part count
  async updateCategoryPartCount(categoryName) {
    try {
      const partCount = await Part.countDocuments({
        category: categoryName,
        isActive: true,
      });

      await Category.findOneAndUpdate(
        { name: categoryName },
        { partCount, updatedAt: new Date() }
      );
    } catch (error) {
      console.error("Error updating category part count:", error);
    }
  }

  // Get frame subfolders
  getFrameSubfolders = async (req, res, next) => {
    try {
      const fs = require("fs");
      const path = require("path");

      const framesPath = path.join(__dirname, "../public/images/parts/frames");

      if (!fs.existsSync(framesPath)) {
        return sendSuccess(res, []);
      }

      const items = fs.readdirSync(framesPath, { withFileTypes: true });
      const subfolders = items
        .filter((item) => item.isDirectory())
        .map((item) => item.name)
        .sort();

      sendSuccess(res, subfolders);
    } catch (error) {
      console.error("Get frame subfolders error:", error);
      next(new ApiError("Failed to fetch frame subfolders", 500));
    }
  };

  // Get frames by type
  getFramesByType = async (req, res, next) => {
    try {
      const { frameType } = req.params;
      const fs = require("fs");
      const path = require("path");

      const frameTypePath = path.join(
        __dirname,
        "../public/images/parts/frames",
        frameType
      );

      if (!fs.existsSync(frameTypePath)) {
        return next(
          new ApiError("Frame type not found", 404, "FRAME_TYPE_NOT_FOUND")
        );
      }

      const files = fs.readdirSync(frameTypePath);
      const imageFiles = files.filter(
        (file) =>
          file.toLowerCase().endsWith(".png") ||
          file.toLowerCase().endsWith(".jpg") ||
          file.toLowerCase().endsWith(".jpeg")
      );

      const frames = imageFiles.map((file) => {
        const name = path.parse(file).name;
        return {
          _id: `frame_${frameType}_${name}`,
          name: name.replace(/-removebg-preview/g, "").replace(/_/g, " "),
          category: "frames",
          imageUrl: `/images/parts/frames/${encodeURIComponent(
            frameType
          )}/${encodeURIComponent(file)}`,
          price: 500, // Default price for frames
          weight: 2.5, // Default weight for frames
          frameType: frameType,
        };
      });

      sendSuccess(res, frames);
    } catch (error) {
      console.error("Get frames by type error:", error);
      next(new ApiError("Failed to fetch frames for type", 500));
    }
  };

  // Helper method to get category statistics
  async getCategoryStatistics(filter) {
    try {
      const pipeline = [
        { $match: filter },
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
            avgPrice: { $avg: "$price" },
            minPrice: { $min: "$price" },
            maxPrice: { $max: "$price" },
            avgWeight: { $avg: "$weight" },
            minWeight: { $min: "$weight" },
            maxWeight: { $max: "$weight" },
          },
        },
        { $sort: { _id: 1 } },
      ];

      const stats = await Part.aggregate(pipeline);
      return stats;
    } catch (error) {
      console.error("Error getting category statistics:", error);
      return [];
    }
  }
}

module.exports = new PartsController();
