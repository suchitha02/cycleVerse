// Simple API integration tests
const partsController = require("../controllers/partsController");
const assemblyController = require("../controllers/assemblyController");

// Mock the models at the top level
jest.mock("../models/Part", () => ({
  find: jest.fn(),
  findById: jest.fn(),
  findOne: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn(),
  countDocuments: jest.fn(),
  aggregate: jest.fn(),
  prototype: {
    save: jest.fn(),
  },
}));

jest.mock("../models/Category", () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findOneAndUpdate: jest.fn(),
  countDocuments: jest.fn(),
}));

jest.mock("../models/Build", () => {
  const mockConstructor = jest.fn().mockImplementation(() => ({
    save: jest.fn(),
    populate: jest.fn(),
  }));
  mockConstructor.find = jest.fn();
  mockConstructor.findById = jest.fn();
  mockConstructor.findByIdAndUpdate = jest.fn();
  mockConstructor.findByIdAndDelete = jest.fn();
  mockConstructor.countDocuments = jest.fn();
  mockConstructor.aggregate = jest.fn();
  return mockConstructor;
});

describe("API Controllers Simple Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("PartsController", () => {
    test("should have all required methods", () => {
      expect(typeof partsController.getCategories).toBe("function");
      expect(typeof partsController.getPartsByCategory).toBe("function");
      expect(typeof partsController.createPart).toBe("function");
      expect(typeof partsController.getPartById).toBe("function");
      expect(typeof partsController.updatePart).toBe("function");
      expect(typeof partsController.deletePart).toBe("function");
      expect(typeof partsController.restorePart).toBe("function");
      expect(typeof partsController.getAllParts).toBe("function");
    });

    test("should have helper methods", () => {
      expect(typeof partsController.getDefaultPositioning).toBe("function");
      expect(typeof partsController.updateCategoryPartCount).toBe("function");
      expect(typeof partsController.getCategoryStatistics).toBe("function");
    });

    test("getDefaultPositioning should return correct structure", () => {
      const framePosition = partsController.getDefaultPositioning("frame");

      expect(framePosition).toHaveProperty("position");
      expect(framePosition).toHaveProperty("dimensions");
      expect(framePosition.position).toHaveProperty("x");
      expect(framePosition.position).toHaveProperty("y");
      expect(framePosition.position).toHaveProperty("zIndex");
      expect(framePosition.dimensions).toHaveProperty("width");
      expect(framePosition.dimensions).toHaveProperty("height");
    });

    test("getDefaultPositioning should return different values for different categories", () => {
      const framePosition = partsController.getDefaultPositioning("frame");
      const wheelsPosition = partsController.getDefaultPositioning("wheels");

      expect(framePosition.position.x).not.toBe(wheelsPosition.position.x);
      expect(framePosition.position.y).not.toBe(wheelsPosition.position.y);
    });

    test("getDefaultPositioning should return default for unknown category", () => {
      const unknownPosition = partsController.getDefaultPositioning("unknown");

      expect(unknownPosition.position.x).toBe(400);
      expect(unknownPosition.position.y).toBe(300);
      expect(unknownPosition.position.zIndex).toBe(1);
      expect(unknownPosition.dimensions.width).toBe(100);
      expect(unknownPosition.dimensions.height).toBe(100);
    });
  });

  describe("AssemblyController", () => {
    test("should have all required methods", () => {
      expect(typeof assemblyController.createAssembly).toBe("function");
      expect(typeof assemblyController.getAssemblyById).toBe("function");
      expect(typeof assemblyController.updateAssembly).toBe("function");
      expect(typeof assemblyController.deleteAssembly).toBe("function");
      expect(typeof assemblyController.getAllAssemblies).toBe("function");
      expect(typeof assemblyController.addPartToAssembly).toBe("function");
      expect(typeof assemblyController.removePartFromAssembly).toBe("function");
      expect(typeof assemblyController.updatePartPosition).toBe("function");
      expect(typeof assemblyController.cloneAssembly).toBe("function");
    });

    test("should have helper methods", () => {
      expect(typeof assemblyController.calculateAssemblyStats).toBe("function");
      expect(typeof assemblyController.getAssemblyStatistics).toBe("function");
    });

    test("calculateAssemblyStats should handle empty assembly", async () => {
      const mockAssembly = {
        _id: "1",
        parts: [],
        totalPrice: 0,
        totalWeight: 0,
        isComplete: false,
      };

      const Category = require("../models/Category");
      Category.find.mockResolvedValue([{ name: "frame" }, { name: "wheels" }]);

      const stats = await assemblyController.calculateAssemblyStats(
        mockAssembly
      );

      expect(stats.partCount).toBe(0);
      expect(stats.totalPrice).toBe(0);
      expect(stats.totalWeight).toBe(0);
      expect(stats.isComplete).toBe(false);
      expect(stats.categoriesUsed).toEqual([]);
      expect(stats.missingCategories).toEqual(["frame", "wheels"]);
    });

    test("getAssemblyStatistics should handle empty result", async () => {
      const Assembly = require("../models/Build");
      Assembly.aggregate.mockResolvedValue([]);

      const stats = await assemblyController.getAssemblyStatistics();

      expect(stats.totalAssemblies).toBe(0);
      expect(stats.completeAssemblies).toBe(0);
      expect(stats.avgPrice).toBe(0);
    });

    test("getAssemblyStatistics should return aggregated data", async () => {
      const Assembly = require("../models/Build");
      const mockStats = [
        {
          totalAssemblies: 5,
          completeAssemblies: 3,
          avgPrice: 1250,
          minPrice: 800,
          maxPrice: 2000,
          avgWeight: 15.5,
          avgPartCount: 6,
        },
      ];

      Assembly.aggregate.mockResolvedValue(mockStats);

      const stats = await assemblyController.getAssemblyStatistics();

      expect(stats.totalAssemblies).toBe(5);
      expect(stats.completeAssemblies).toBe(3);
      expect(stats.avgPrice).toBe(1250);
    });
  });

  describe("Error Handling", () => {
    test("controllers should handle database errors gracefully", async () => {
      const Category = require("../models/Category");
      Category.find.mockRejectedValue(new Error("Database connection failed"));

      // Mock response and next function
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockNext = jest.fn();

      await partsController.getCategories({}, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalled();
      expect(mockNext.mock.calls[0][0]).toBeInstanceOf(Error);
    });

    test("assembly controller should handle missing assembly", async () => {
      const Assembly = require("../models/Build");
      Assembly.findById.mockResolvedValue(null);

      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockNext = jest.fn();

      await assemblyController.getAssemblyById(
        { params: { id: "1" } },
        mockRes,
        mockNext
      );

      expect(mockNext).toHaveBeenCalled();
      const error = mockNext.mock.calls[0][0];
      expect(error.message).toContain("Failed to fetch assembly");
    });
  });

  describe("Validation", () => {
    test("parts controller should validate required fields", async () => {
      const mockReq = {
        body: {
          name: "Test Part",
          // Missing category and imageUrl
        },
      };
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockNext = jest.fn();

      await partsController.createPart(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalled();
      const error = mockNext.mock.calls[0][0];
      expect(error.code).toBe("VALIDATION_ERROR");
    });

    test("assembly controller should validate part positions", async () => {
      const mockReq = {
        body: {
          name: "Test Assembly",
          parts: [
            {
              partId: "507f1f77bcf86cd799439011",
              position: { x: "invalid", y: 200 }, // Invalid position
            },
          ],
        },
      };
      const mockRes = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      };
      const mockNext = jest.fn();

      const Part = require("../models/Part");
      Part.find.mockResolvedValue([
        { _id: "507f1f77bcf86cd799439011", isActive: true },
      ]);

      await assemblyController.createAssembly(mockReq, mockRes, mockNext);

      expect(mockNext).toHaveBeenCalled();
      const error = mockNext.mock.calls[0][0];
      expect(error.code).toBe("INVALID_POSITION");
    });
  });
});
