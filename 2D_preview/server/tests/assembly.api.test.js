const request = require("supertest");
const express = require("express");
const assemblyController = require("../controllers/assemblyController");
const Assembly = require("../models/Build");
const Part = require("../models/Part");
const Category = require("../models/Category");

// Mock the models
jest.mock("../models/Build");
jest.mock("../models/Part");
jest.mock("../models/Category");

// Mock response helper
jest.mock("../utils/responseHelper", () => ({
  sendSuccess: jest.fn((res, data, message, statusCode) => {
    res.status(statusCode || 200).json({
      success: true,
      data,
      message: message || "Success",
      timestamp: new Date().toISOString(),
    });
  }),
}));

// Create express app for testing
const app = express();
app.use(express.json());

// Add routes
app.post("/", assemblyController.createAssembly);
app.get("/:id", assemblyController.getAssemblyById);
app.put("/:id", assemblyController.updateAssembly);
app.delete("/:id", assemblyController.deleteAssembly);
app.post("/:id/parts", assemblyController.addPartToAssembly);
app.delete("/:id/parts/:partId", assemblyController.removePartFromAssembly);
app.put("/:id/parts/:partId/position", assemblyController.updatePartPosition);
app.post("/:id/clone", assemblyController.cloneAssembly);
app.get("/", assemblyController.getAllAssemblies);

// Error handling middleware
app.use((error, req, res, next) => {
  res.status(error.statusCode || 500).json({
    success: false,
    error: {
      code: error.code || "ERROR",
      message: error.message,
    },
    timestamp: new Date().toISOString(),
  });
});

describe("Assembly API Integration Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /", () => {
    test("should create new assembly successfully", async () => {
      const assemblyData = {
        name: "My Custom Bike",
        parts: [
          {
            partId: "507f1f77bcf86cd799439011",
            position: { x: 100, y: 200 },
            rotation: 0,
          },
        ],
      };

      const mockParts = [
        { _id: "507f1f77bcf86cd799439011", name: "Frame", isActive: true },
      ];
      const mockAssembly = {
        _id: "507f1f77bcf86cd799439012",
        ...assemblyData,
        save: jest.fn().mockResolvedValue(true),
        populate: jest.fn().mockResolvedValue(true),
      };

      Part.find.mockResolvedValue(mockParts);
      Assembly.mockImplementation(() => mockAssembly);

      const response = await request(app)
        .post("/")
        .send(assemblyData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("created successfully");
    });

    test("should return 400 for invalid parts", async () => {
      const assemblyData = {
        name: "My Custom Bike",
        parts: [
          {
            partId: "507f1f77bcf86cd799439011",
            position: { x: 100, y: 200 },
          },
        ],
      };

      Part.find.mockResolvedValue([]); // No parts found

      const response = await request(app)
        .post("/")
        .send(assemblyData)
        .expect(400);

      expect(response.body.error.code).toBe("INVALID_PARTS");
    });

    test("should return 400 for invalid position data", async () => {
      const assemblyData = {
        name: "My Custom Bike",
        parts: [
          {
            partId: "507f1f77bcf86cd799439011",
            position: { x: "invalid", y: 200 }, // Invalid position
          },
        ],
      };

      const mockParts = [{ _id: "507f1f77bcf86cd799439011", isActive: true }];
      Part.find.mockResolvedValue(mockParts);

      const response = await request(app)
        .post("/")
        .send(assemblyData)
        .expect(400);

      expect(response.body.error.code).toBe("INVALID_POSITION");
    });
  });

  describe("GET /:id", () => {
    test("should return assembly with details", async () => {
      const mockAssembly = {
        _id: "507f1f77bcf86cd799439012",
        name: "My Custom Bike",
        parts: [],
        totalPrice: 1500,
        totalWeight: 15,
        isComplete: true,
        toJSON: () => ({
          _id: "507f1f77bcf86cd799439012",
          name: "My Custom Bike",
          parts: [],
          totalPrice: 1500,
          totalWeight: 15,
          isComplete: true,
        }),
        populate: jest.fn().mockResolvedValue(true),
      };

      Assembly.findById.mockResolvedValue(mockAssembly);
      Assembly.findById.mockReturnValue({
        populate: jest.fn().mockResolvedValue(mockAssembly),
      });
      Category.find.mockResolvedValue([]);

      const response = await request(app)
        .get("/507f1f77bcf86cd799439012")
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.statistics).toBeDefined();
    });

    test("should return 404 for non-existent assembly", async () => {
      Assembly.findById.mockResolvedValue(null);

      const response = await request(app)
        .get("/507f1f77bcf86cd799439012")
        .expect(404);

      expect(response.body.error.code).toBe("ASSEMBLY_NOT_FOUND");
    });
  });

  describe("PUT /:id", () => {
    test("should update assembly successfully", async () => {
      const updateData = {
        name: "Updated Bike",
        parts: [
          {
            partId: "507f1f77bcf86cd799439011",
            position: { x: 150, y: 250 },
          },
        ],
      };

      const mockAssembly = {
        _id: "507f1f77bcf86cd799439012",
        name: "Old Bike",
      };
      const mockParts = [{ _id: "507f1f77bcf86cd799439011", isActive: true }];
      const updatedAssembly = { ...mockAssembly, ...updateData };

      Assembly.findById.mockResolvedValue(mockAssembly);
      Part.find.mockResolvedValue(mockParts);
      Assembly.findByIdAndUpdate.mockReturnValue({
        populate: jest.fn().mockResolvedValue(updatedAssembly),
      });

      const response = await request(app)
        .put("/507f1f77bcf86cd799439012")
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("updated successfully");
    });

    test("should return 404 for non-existent assembly", async () => {
      Assembly.findById.mockResolvedValue(null);

      const response = await request(app)
        .put("/507f1f77bcf86cd799439012")
        .send({ name: "Updated" })
        .expect(404);

      expect(response.body.error.code).toBe("ASSEMBLY_NOT_FOUND");
    });
  });

  describe("DELETE /:id", () => {
    test("should delete assembly successfully", async () => {
      const mockAssembly = {
        _id: "507f1f77bcf86cd799439012",
        name: "Test Bike",
      };

      Assembly.findByIdAndDelete.mockResolvedValue(mockAssembly);

      const response = await request(app)
        .delete("/507f1f77bcf86cd799439012")
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("deleted successfully");
    });

    test("should return 404 for non-existent assembly", async () => {
      Assembly.findByIdAndDelete.mockResolvedValue(null);

      const response = await request(app)
        .delete("/507f1f77bcf86cd799439012")
        .expect(404);

      expect(response.body.error.code).toBe("ASSEMBLY_NOT_FOUND");
    });
  });

  describe("POST /:id/parts", () => {
    test("should add part to assembly successfully", async () => {
      const partData = {
        partId: "507f1f77bcf86cd799439011",
        position: { x: 100, y: 200 },
        rotation: 0,
      };

      const mockPart = {
        _id: "507f1f77bcf86cd799439011",
        name: "Frame",
        isActive: true,
      };
      const mockAssembly = {
        _id: "507f1f77bcf86cd799439012",
        parts: [],
        save: jest.fn().mockResolvedValue(true),
        populate: jest.fn().mockResolvedValue(true),
      };

      Part.findOne.mockResolvedValue(mockPart);
      Assembly.findById.mockResolvedValue(mockAssembly);

      const response = await request(app)
        .post("/507f1f77bcf86cd799439012/parts")
        .send(partData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("added to assembly");
      expect(mockAssembly.parts).toHaveLength(1);
    });

    test("should return 400 for missing required fields", async () => {
      const response = await request(app)
        .post("/507f1f77bcf86cd799439012/parts")
        .send({ partId: "507f1f77bcf86cd799439011" }) // Missing position
        .expect(400);

      expect(response.body.error.code).toBe("MISSING_REQUIRED_FIELDS");
    });

    test("should return 404 for non-existent part", async () => {
      Part.findOne.mockResolvedValue(null);

      const response = await request(app)
        .post("/507f1f77bcf86cd799439012/parts")
        .send({
          partId: "507f1f77bcf86cd799439011",
          position: { x: 100, y: 200 },
        })
        .expect(404);

      expect(response.body.error.code).toBe("PART_NOT_FOUND");
    });
  });

  describe("DELETE /:id/parts/:partId", () => {
    test("should remove part from assembly successfully", async () => {
      const mockAssembly = {
        _id: "507f1f77bcf86cd799439012",
        parts: [
          { partId: "507f1f77bcf86cd799439011", position: { x: 100, y: 200 } },
        ],
        save: jest.fn().mockResolvedValue(true),
        populate: jest.fn().mockResolvedValue(true),
      };

      Assembly.findById.mockResolvedValue(mockAssembly);

      const response = await request(app)
        .delete("/507f1f77bcf86cd799439012/parts/507f1f77bcf86cd799439011")
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("removed from assembly");
      expect(mockAssembly.parts).toHaveLength(0);
    });

    test("should return 404 for part not in assembly", async () => {
      const mockAssembly = {
        _id: "507f1f77bcf86cd799439012",
        parts: [],
      };

      Assembly.findById.mockResolvedValue(mockAssembly);

      const response = await request(app)
        .delete("/507f1f77bcf86cd799439012/parts/507f1f77bcf86cd799439011")
        .expect(404);

      expect(response.body.error.code).toBe("PART_NOT_IN_ASSEMBLY");
    });
  });

  describe("PUT /:id/parts/:partId/position", () => {
    test("should update part position successfully", async () => {
      const newPosition = { x: 150, y: 250 };
      const mockAssembly = {
        _id: "507f1f77bcf86cd799439012",
        parts: [
          { partId: "507f1f77bcf86cd799439011", position: { x: 100, y: 200 } },
        ],
        save: jest.fn().mockResolvedValue(true),
        populate: jest.fn().mockResolvedValue(true),
      };

      Assembly.findById.mockResolvedValue(mockAssembly);

      const response = await request(app)
        .put(
          "/507f1f77bcf86cd799439012/parts/507f1f77bcf86cd799439011/position"
        )
        .send({ position: newPosition })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("position updated");
      expect(mockAssembly.parts[0].position).toEqual(newPosition);
    });

    test("should return 400 for missing position", async () => {
      const response = await request(app)
        .put(
          "/507f1f77bcf86cd799439012/parts/507f1f77bcf86cd799439011/position"
        )
        .send({}) // Missing position
        .expect(400);

      expect(response.body.error.code).toBe("MISSING_POSITION");
    });
  });

  describe("POST /:id/clone", () => {
    test("should clone assembly successfully", async () => {
      const originalAssembly = {
        _id: "507f1f77bcf86cd799439012",
        name: "Original Bike",
        parts: [
          { partId: "507f1f77bcf86cd799439011", position: { x: 100, y: 200 } },
        ],
      };

      const clonedAssembly = {
        _id: "507f1f77bcf86cd799439013",
        name: "Original Bike (Copy)",
        parts: originalAssembly.parts,
        save: jest.fn().mockResolvedValue(true),
        populate: jest.fn().mockResolvedValue(true),
      };

      Assembly.findById.mockResolvedValue(originalAssembly);
      Assembly.mockImplementation(() => clonedAssembly);

      const response = await request(app)
        .post("/507f1f77bcf86cd799439012/clone")
        .send({ name: "Cloned Bike" })
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("cloned successfully");
    });

    test("should return 404 for non-existent assembly", async () => {
      Assembly.findById.mockResolvedValue(null);

      const response = await request(app)
        .post("/507f1f77bcf86cd799439012/clone")
        .send({ name: "Cloned Bike" })
        .expect(404);

      expect(response.body.error.code).toBe("ASSEMBLY_NOT_FOUND");
    });
  });

  describe("GET /", () => {
    test("should return filtered and paginated assemblies", async () => {
      const mockAssemblies = [
        { _id: "1", name: "Bike 1", totalPrice: 1000, isComplete: true },
        { _id: "2", name: "Bike 2", totalPrice: 1500, isComplete: false },
      ];

      Assembly.find.mockReturnValue({
        populate: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        sort: jest.fn().mockResolvedValue(mockAssemblies),
      });
      Assembly.countDocuments.mockResolvedValue(2);
      Assembly.aggregate.mockResolvedValue([
        {
          totalAssemblies: 2,
          completeAssemblies: 1,
          avgPrice: 1250,
        },
      ]);

      const response = await request(app)
        .get("/?isComplete=true&limit=10&page=1")
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.assemblies).toHaveLength(2);
      expect(response.body.data.pagination.total).toBe(2);
      expect(response.body.data.statistics).toBeDefined();
    });

    test("should handle search queries", async () => {
      Assembly.find.mockReturnValue({
        populate: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        sort: jest.fn().mockResolvedValue([]),
      });
      Assembly.countDocuments.mockResolvedValue(0);
      Assembly.aggregate.mockResolvedValue([]);

      const response = await request(app).get("/?search=custom").expect(200);

      expect(Assembly.find).toHaveBeenCalledWith(
        expect.objectContaining({
          name: { $regex: "custom", $options: "i" },
        })
      );
    });

    test("should handle price range filters", async () => {
      Assembly.find.mockReturnValue({
        populate: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        sort: jest.fn().mockResolvedValue([]),
      });
      Assembly.countDocuments.mockResolvedValue(0);
      Assembly.aggregate.mockResolvedValue([]);

      const response = await request(app)
        .get("/?minPrice=1000&maxPrice=2000")
        .expect(200);

      expect(Assembly.find).toHaveBeenCalledWith(
        expect.objectContaining({
          totalPrice: { $gte: 1000, $lte: 2000 },
        })
      );
    });
  });
});
