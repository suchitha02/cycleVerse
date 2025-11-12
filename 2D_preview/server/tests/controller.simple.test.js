// Mock the models first
jest.mock("../models/Category", () => ({
  countDocuments: jest.fn(),
  findOneAndUpdate: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  deleteMany: jest.fn(),
}));

jest.mock("../models/Part", () => ({
  countDocuments: jest.fn(),
  findOne: jest.fn(),
  findOneAndUpdate: jest.fn(),
  deleteMany: jest.fn(),
}));

// Mock ScraperService
jest.mock("../services/scraperService", () => {
  return jest.fn().mockImplementation(() => ({
    scrapeAllData: jest.fn(),
    testScrapeCategory: jest.fn(),
  }));
});

const scraperController = require("../controllers/scraperController");
const Category = require("../models/Category");
const Part = require("../models/Part");

describe("ScraperController Simple Tests", () => {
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

  describe("getPartPositioning", () => {
    test("should return correct positioning for frame category", () => {
      const framePosition = scraperController.getPartPositioning("frame");

      expect(framePosition).toEqual({
        position: {
          x: 400,
          y: 300,
          zIndex: 1,
        },
        dimensions: {
          width: 200,
          height: 150,
        },
      });
    });

    test("should return correct positioning for wheels category", () => {
      const wheelsPosition = scraperController.getPartPositioning("wheels");

      expect(wheelsPosition).toEqual({
        position: {
          x: 200,
          y: 450,
          zIndex: 2,
        },
        dimensions: {
          width: 80,
          height: 80,
        },
      });
    });

    test("should return default positioning for unknown categories", () => {
      const unknownPosition = scraperController.getPartPositioning("unknown");

      expect(unknownPosition).toEqual({
        position: {
          x: 400,
          y: 300,
          zIndex: 1,
        },
        dimensions: {
          width: 100,
          height: 100,
        },
      });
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
      expect(Part.findOne).toHaveBeenCalledWith({ isActive: true });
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

  describe("scraping progress management", () => {
    test("should initialize with idle state", () => {
      expect(scraperController.scrapingInProgress).toBe(false);
      expect(scraperController.scrapingProgress.status).toBe("idle");
      expect(scraperController.scrapingProgress.categoriesProcessed).toBe(0);
      expect(scraperController.scrapingProgress.partsFound).toBe(0);
      expect(scraperController.scrapingProgress.errors).toEqual([]);
    });

    test("should track scraping progress", () => {
      scraperController.scrapingInProgress = true;
      scraperController.scrapingProgress.status = "running";
      scraperController.scrapingProgress.categoriesProcessed = 3;
      scraperController.scrapingProgress.partsFound = 15;

      expect(scraperController.scrapingInProgress).toBe(true);
      expect(scraperController.scrapingProgress.status).toBe("running");
      expect(scraperController.scrapingProgress.categoriesProcessed).toBe(3);
      expect(scraperController.scrapingProgress.partsFound).toBe(15);
    });
  });
});
