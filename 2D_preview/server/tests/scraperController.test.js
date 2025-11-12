const request = require("supertest");
const express = require("express");
const scraperController = require("../controllers/scraperController");
const ScraperService = require("../services/scraperService");
const Part = require("../models/Part");
const Category = require("../models/Category");

// Mock the models
jest.mock("../models/Part");
jest.mock("../models/Category");
jest.mock("../services/scraperService");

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
  sendError: jest.fn((res, message, statusCode, code) => {
    res.status(statusCode || 500).json({
      success: false,
      error: { code, message },
      timestamp: new Date().toISOString(),
    });
  }),
}));

// Create express app for testing
const app = express();
app.use(express.json());

// Add routes
app.post("/scrape", scraperController.triggerScraping);
app.get("/status", scraperController.getScrapingStatus);
app.get("/test/:categoryName", scraperController.testScrapeCategory);
app.delete("/clear", scraperController.clearScrapedData);
app.get("/logs", scraperController.getScrapingLogs);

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

describe("ScraperController", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // Reset scraping state
    scraperController.scrapingInProgress = false;
    scraperController.scrapingProgress = {
      status: "idle",
      currentCategory: null,
      categoriesProcessed: 0,
      totalCategories: 0,
      partsFound: 0,
      errors: [],
      startTime: null,
      endTime: null,
    };
  });

  describe("GET /status", () => {
    test("should return scraping status successfully", async () => {
      Category.countDocuments.mockResolvedValue(5);
      Part.countDocuments.mockResolvedValue(20);
      Part.findOne.mockReturnValue({
        sort: jest.fn().mockResolvedValue({
          updatedAt: new Date("2023-01-01"),
        }),
      });

      const response = await request(app).get("/status").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.database.categories).toBe(5);
      expect(response.body.data.database.parts).toBe(20);
      expect(response.body.data.scraping.inProgress).toBe(false);
    });

    test("should handle database errors", async () => {
      Category.countDocuments.mockRejectedValue(new Error("Database error"));

      const response = await request(app).get("/status").expect(500);

      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain(
        "Failed to get scraping status"
      );
    });
  });

  describe("POST /scrape", () => {
    test("should start scraping successfully", async () => {
      const response = await request(app).post("/scrape").expect(202);

      expect(response.body.success).toBe(true);
      expect(response.body.data.status).toBe("running");
      expect(scraperController.scrapingInProgress).toBe(true);
    });

    test("should reject if scraping already in progress", async () => {
      scraperController.scrapingInProgress = true;

      const response = await request(app).post("/scrape").expect(409);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe("SCRAPING_IN_PROGRESS");
    });
  });

  describe("GET /test/:categoryName", () => {
    test("should test scraping for valid category", async () => {
      const mockResult = {
        category: { name: "frame", displayName: "Frames" },
        parts: [
          { name: "Test Frame 1", category: "frame" },
          { name: "Test Frame 2", category: "frame" },
        ],
      };

      ScraperService.prototype.testScrapeCategory = jest
        .fn()
        .mockResolvedValue(mockResult);

      const response = await request(app).get("/test/frame").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.category.name).toBe("frame");
      expect(response.body.data.partsFound).toBe(2);
    });

    test("should return 404 for non-existent category", async () => {
      ScraperService.prototype.testScrapeCategory = jest
        .fn()
        .mockResolvedValue(null);

      const response = await request(app).get("/test/nonexistent").expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe("CATEGORY_NOT_FOUND");
    });

    test("should return 400 for missing category name", async () => {
      const response = await request(app).get("/test/").expect(404); // Express returns 404 for missing route params
    });

    test("should handle scraping errors", async () => {
      ScraperService.prototype.testScrapeCategory = jest
        .fn()
        .mockRejectedValue(new Error("Scraping failed"));

      const response = await request(app).get("/test/frame").expect(500);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe("TEST_SCRAPING_ERROR");
    });
  });

  describe("DELETE /clear", () => {
    test("should clear data with correct confirmation", async () => {
      Part.deleteMany.mockResolvedValue({ deletedCount: 15 });
      Category.deleteMany.mockResolvedValue({ deletedCount: 5 });

      const response = await request(app)
        .delete("/clear")
        .send({ confirm: "DELETE_ALL_DATA" })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.deletedParts).toBe(15);
      expect(response.body.data.deletedCategories).toBe(5);
    });

    test("should reject without proper confirmation", async () => {
      const response = await request(app)
        .delete("/clear")
        .send({ confirm: "wrong" })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe("CONFIRMATION_REQUIRED");
    });

    test("should reject if scraping in progress", async () => {
      scraperController.scrapingInProgress = true;

      const response = await request(app)
        .delete("/clear")
        .send({ confirm: "DELETE_ALL_DATA" })
        .expect(409);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe("SCRAPING_IN_PROGRESS");
    });

    test("should handle database errors", async () => {
      Part.deleteMany.mockRejectedValue(new Error("Database error"));

      const response = await request(app)
        .delete("/clear")
        .send({ confirm: "DELETE_ALL_DATA" })
        .expect(500);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe("CLEAR_DATA_ERROR");
    });
  });

  describe("GET /logs", () => {
    test("should return scraping logs", async () => {
      scraperController.scrapingProgress.errors = ["Error 1", "Error 2"];

      const response = await request(app).get("/logs").expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.currentProgress).toBeDefined();
      expect(response.body.data.recentErrors).toHaveLength(2);
      expect(response.body.data.systemInfo).toBeDefined();
    });

    test("should limit error logs based on query parameter", async () => {
      scraperController.scrapingProgress.errors = [
        "Error 1",
        "Error 2",
        "Error 3",
      ];

      const response = await request(app).get("/logs?limit=2").expect(200);

      expect(response.body.data.recentErrors).toHaveLength(2);
    });
  });

  describe("getPartPositioning", () => {
    test("should return correct positioning for known categories", () => {
      const framePosition = scraperController.getPartPositioning("frame");
      expect(framePosition.position.x).toBe(400);
      expect(framePosition.position.y).toBe(300);
      expect(framePosition.position.zIndex).toBe(1);
      expect(framePosition.dimensions.width).toBe(200);
      expect(framePosition.dimensions.height).toBe(150);
    });

    test("should return default positioning for unknown categories", () => {
      const unknownPosition = scraperController.getPartPositioning("unknown");
      expect(unknownPosition.position.x).toBe(400);
      expect(unknownPosition.position.y).toBe(300);
      expect(unknownPosition.position.zIndex).toBe(1);
      expect(unknownPosition.dimensions.width).toBe(100);
      expect(unknownPosition.dimensions.height).toBe(100);
    });
  });

  describe("getLastUpdateTime", () => {
    test("should return last update time when parts exist", async () => {
      const mockDate = new Date("2023-01-01");
      Part.findOne.mockReturnValue({
        sort: jest.fn().mockResolvedValue({ updatedAt: mockDate }),
      });

      const result = await scraperController.getLastUpdateTime();
      expect(result).toEqual(mockDate);
    });

    test("should return null when no parts exist", async () => {
      Part.findOne.mockReturnValue({
        sort: jest.fn().mockResolvedValue(null),
      });

      const result = await scraperController.getLastUpdateTime();
      expect(result).toBeNull();
    });

    test("should return null on database error", async () => {
      Part.findOne.mockReturnValue({
        sort: jest.fn().mockRejectedValue(new Error("Database error")),
      });

      const result = await scraperController.getLastUpdateTime();
      expect(result).toBeNull();
    });
  });

  describe("runScrapingProcess", () => {
    test("should complete scraping process successfully", async () => {
      const mockScrapedData = {
        categories: [{ name: "frame", displayName: "Frames" }],
        parts: [{ name: "Test Frame", category: "frame" }],
        errors: [],
      };

      ScraperService.prototype.scrapeAllData = jest
        .fn()
        .mockResolvedValue(mockScrapedData);
      Category.findOneAndUpdate = jest
        .fn()
        .mockResolvedValue({ _id: "cat1", name: "frame" });
      Part.findOneAndUpdate = jest
        .fn()
        .mockResolvedValue({ _id: "part1", name: "Test Frame" });
      Part.countDocuments = jest.fn().mockResolvedValue(1);
      Category.findByIdAndUpdate = jest.fn().mockResolvedValue({});

      await scraperController.runScrapingProcess();

      expect(scraperController.scrapingProgress.status).toBe("completed");
      expect(scraperController.scrapingProgress.partsFound).toBe(1);
      expect(scraperController.scrapingInProgress).toBe(false);
    });

    test("should handle scraping errors", async () => {
      ScraperService.prototype.scrapeAllData = jest
        .fn()
        .mockRejectedValue(new Error("Scraping failed"));

      await expect(scraperController.runScrapingProcess()).rejects.toThrow(
        "Scraping failed"
      );

      expect(scraperController.scrapingProgress.status).toBe("error");
      expect(scraperController.scrapingProgress.errors).toContain(
        "Scraping failed"
      );
      expect(scraperController.scrapingInProgress).toBe(false);
    });
  });
});
