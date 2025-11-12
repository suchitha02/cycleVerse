const request = require("supertest");
const express = require("express");
const mongoose = require("mongoose");
const partsController = require("../controllers/partsController");
const Part = require("../models/Part");
const Category = require("../models/Category");

// Mock the models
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
app.get("/categories", partsController.getCategories);
app.get("/category/:categoryId", partsController.getPartsByCategory);
app.post("/", partsController.createPart);
app.get("/:id", partsController.getPartById);
app.put("/:id", partsController.updatePart);
app.delete("/:id", partsController.deletePart);
app.post("/:id/restore", partsController.restorePart);
app.get("/", partsController.getAllParts);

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

describe("Parts API Integration Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("GET /categories", () => {
    test("should return all active categories", async () => {
      const mockCategories = [
        {
          _id: "1",
          name: "frame",
          displayName: "Frames",
          isActive: true,
          sortOrder: 1,
        },
        {
          _id: "2",
          name: "wheels",
          displayName: "Wheels",
          isActive: true,
          sortOrder: 2,
        },
      ];

      Category.find.mockReturnValue({
        sort: jest.fn().mockResolvedValue(mockCategories),
      });

      const response = await request(app).get("/categories").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(2);
      expect(Category.find).toHaveBeenCalledWith({ isActive: true });
    });

    test("should include inactive categories when requested", async () => {
      const mockCategories = [
        { _id: "1", name: "frame", displayName: "Frames", isActive: true },
        { _id: "2", name: "wheels", displayName: "Wheels", isActive: false },
      ];

      Category.find.mockReturnValue({
        sort: jest.fn().mockResolvedValue(mockCategories),
      });

      const response = await request(app)
        .get("/categories?includeInactive=true")
        .expect(200);

      expect(Category.find).toHaveBeenCalledWith({});
    });
  });

  describe("GET /category/:categoryId", () => {
    test("should return parts for valid category", async () => {
      const mockCategory = { _id: "1", name: "frame", displayName: "Frames" };
      const mockParts = [
        { _id: "1", name: "Carbon Frame", category: "frame", isActive: true },
        { _id: "2", name: "Steel Frame", category: "frame", isActive: true },
      ];

      Category.findOne.mockResolvedValue(mockCategory);
      Part.find.mockReturnValue({
        limit: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        sort: jest.fn().mockResolvedValue(mockParts),
      });
      Part.countDocuments.mockResolvedValue(2);

      const response = await request(app).get("/category/frame").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.parts).toHaveLength(2);
      expect(response.body.data.category).toEqual(mockCategory);
    });

    test("should return 404 for non-existent category", async () => {
      Category.findOne.mockResolvedValue(null);

      const response = await request(app)
        .get("/category/nonexistent")
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe("CATEGORY_NOT_FOUND");
    });
  });

  describe("POST /", () => {
    test("should create new part successfully", async () => {
      const newPartData = {
        name: "Test Frame",
        category: "frame",
        imageUrl: "/images/test.jpg",
        price: 500,
        weight: 2.5,
      };

      const mockCategory = { _id: "1", name: "frame", displayName: "Frames" };
      const mockPart = { _id: "1", ...newPartData, isActive: true };

      Category.findOne.mockResolvedValue(mockCategory);
      Part.findOne.mockResolvedValue(null); // No existing part
      Part.prototype.save = jest.fn().mockResolvedValue(mockPart);
      Category.findOneAndUpdate.mockResolvedValue(mockCategory);

      const response = await request(app)
        .post("/")
        .send(newPartData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(newPartData.name);
    });

    test("should return 400 for missing required fields", async () => {
      const invalidData = {
        name: "Test Frame",
        // Missing category and imageUrl
      };

      const response = await request(app)
        .post("/")
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe("VALIDATION_ERROR");
    });

    test("should return 400 for invalid category", async () => {
      const newPartData = {
        name: "Test Frame",
        category: "nonexistent",
        imageUrl: "/images/test.jpg",
      };

      Category.findOne.mockResolvedValue(null);

      const response = await request(app)
        .post("/")
        .send(newPartData)
        .expect(400);

      expect(response.body.error.code).toBe("INVALID_CATEGORY");
    });

    test("should return 409 for duplicate part", async () => {
      const newPartData = {
        name: "Existing Frame",
        category: "frame",
        imageUrl: "/images/test.jpg",
      };

      const mockCategory = { _id: "1", name: "frame" };
      const existingPart = {
        _id: "1",
        name: "Existing Frame",
        category: "frame",
      };

      Category.findOne.mockResolvedValue(mockCategory);
      Part.findOne.mockResolvedValue(existingPart);

      const response = await request(app)
        .post("/")
        .send(newPartData)
        .expect(409);

      expect(response.body.error.code).toBe("DUPLICATE_PART");
    });
  });

  describe("GET /:id", () => {
    test("should return part details with category info", async () => {
      const mockPart = {
        _id: "1",
        name: "Test Frame",
        category: "frame",
        toJSON: () => ({ _id: "1", name: "Test Frame", category: "frame" }),
      };
      const mockCategory = { _id: "1", name: "frame", displayName: "Frames" };

      Part.findById.mockResolvedValue(mockPart);
      Category.findOne.mockResolvedValue(mockCategory);

      const response = await request(app).get("/1").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.categoryInfo).toEqual(mockCategory);
    });

    test("should return 404 for non-existent part", async () => {
      Part.findById.mockResolvedValue(null);

      const response = await request(app).get("/nonexistent").expect(404);

      expect(response.body.error.code).toBe("PART_NOT_FOUND");
    });
  });

  describe("PUT /:id", () => {
    test("should update part successfully", async () => {
      const updateData = { name: "Updated Frame", price: 600 };
      const currentPart = { _id: "1", name: "Old Frame", category: "frame" };
      const updatedPart = { _id: "1", ...updateData, category: "frame" };

      Part.findById.mockResolvedValue(currentPart);
      Part.findByIdAndUpdate.mockResolvedValue(updatedPart);

      const response = await request(app)
        .put("/1")
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(updateData.name);
    });

    test("should return 404 for non-existent part", async () => {
      Part.findById.mockResolvedValue(null);

      const response = await request(app)
        .put("/nonexistent")
        .send({ name: "Updated" })
        .expect(404);

      expect(response.body.error.code).toBe("PART_NOT_FOUND");
    });
  });

  describe("DELETE /:id", () => {
    test("should soft delete part by default", async () => {
      const mockPart = { _id: "1", name: "Test Frame", category: "frame" };
      const updatedPart = { ...mockPart, isActive: false };

      Part.findById.mockResolvedValue(mockPart);
      Part.findByIdAndUpdate.mockResolvedValue(updatedPart);
      Category.findOneAndUpdate.mockResolvedValue({});

      const response = await request(app).delete("/1").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("deactivated");
    });

    test("should permanently delete when requested", async () => {
      const mockPart = { _id: "1", name: "Test Frame", category: "frame" };

      Part.findById.mockResolvedValue(mockPart);
      Part.findByIdAndDelete.mockResolvedValue(mockPart);
      Category.findOneAndUpdate.mockResolvedValue({});

      const response = await request(app)
        .delete("/1?permanent=true")
        .expect(200);

      expect(response.body.message).toContain("permanently deleted");
    });
  });

  describe("POST /:id/restore", () => {
    test("should restore inactive part", async () => {
      const mockPart = {
        _id: "1",
        name: "Test Frame",
        category: "frame",
        isActive: false,
      };
      const restoredPart = { ...mockPart, isActive: true };

      Part.findById.mockResolvedValue(mockPart);
      Part.findByIdAndUpdate.mockResolvedValue(restoredPart);
      Category.findOneAndUpdate.mockResolvedValue({});

      const response = await request(app).post("/1/restore").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain("restored");
    });

    test("should return 400 for already active part", async () => {
      const mockPart = { _id: "1", name: "Test Frame", isActive: true };

      Part.findById.mockResolvedValue(mockPart);

      const response = await request(app).post("/1/restore").expect(400);

      expect(response.body.error.code).toBe("PART_ALREADY_ACTIVE");
    });
  });

  describe("GET /", () => {
    test("should return filtered and paginated parts", async () => {
      const mockParts = [
        { _id: "1", name: "Frame 1", category: "frame", price: 500 },
        { _id: "2", name: "Frame 2", category: "frame", price: 600 },
      ];

      Part.find.mockReturnValue({
        limit: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        sort: jest.fn().mockResolvedValue(mockParts),
      });
      Part.countDocuments.mockResolvedValue(2);
      Part.aggregate.mockResolvedValue([]);

      const response = await request(app)
        .get("/?category=frame&limit=10&page=1")
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.parts).toHaveLength(2);
      expect(response.body.data.pagination.total).toBe(2);
    });

    test("should handle search queries", async () => {
      Part.find.mockReturnValue({
        limit: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        sort: jest.fn().mockResolvedValue([]),
      });
      Part.countDocuments.mockResolvedValue(0);
      Part.aggregate.mockResolvedValue([]);

      const response = await request(app).get("/?search=carbon").expect(200);

      expect(Part.find).toHaveBeenCalledWith(
        expect.objectContaining({
          $or: expect.arrayContaining([
            { name: { $regex: "carbon", $options: "i" } },
          ]),
        })
      );
    });
  });
});
