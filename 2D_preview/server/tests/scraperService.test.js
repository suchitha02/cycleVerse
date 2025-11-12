const ScraperService = require("../services/scraperService");
const fs = require("fs").promises;
const path = require("path");

// Mock puppeteer
jest.mock("puppeteer", () => ({
  launch: jest.fn(() => ({
    newPage: jest.fn(() => ({
      setUserAgent: jest.fn(),
      setViewport: jest.fn(),
      setExtraHTTPHeaders: jest.fn(),
      goto: jest.fn(),
      evaluate: jest.fn(),
      waitForSelector: jest.fn(),
      click: jest.fn(),
    })),
    close: jest.fn(),
  })),
}));

// Mock axios
jest.mock("axios", () => ({
  __esModule: true,
  default: jest.fn(() => ({
    data: {
      pipe: jest.fn(),
    },
    headers: {
      "content-type": "image/jpeg",
    },
  })),
}));

// Mock fs
jest.mock("fs", () => ({
  promises: {
    mkdir: jest.fn(),
  },
  createWriteStream: jest.fn(() => ({
    on: jest.fn((event, callback) => {
      if (event === "finish") {
        setTimeout(callback, 100);
      }
    }),
  })),
}));

describe("ScraperService", () => {
  let scraperService;
  let mockBrowser;
  let mockPage;

  beforeEach(() => {
    scraperService = new ScraperService();

    // Reset mocks
    jest.clearAllMocks();

    // Setup mock browser and page
    const puppeteer = require("puppeteer");
    mockBrowser = {
      newPage: jest.fn(),
      close: jest.fn(),
    };
    mockPage = {
      setUserAgent: jest.fn(),
      setViewport: jest.fn(),
      setExtraHTTPHeaders: jest.fn(),
      goto: jest.fn(),
      evaluate: jest.fn(),
      waitForSelector: jest.fn(),
      click: jest.fn(),
    };

    mockBrowser.newPage.mockResolvedValue(mockPage);
    puppeteer.launch.mockResolvedValue(mockBrowser);
  });

  describe("Constructor", () => {
    test("should initialize with correct default values", () => {
      expect(scraperService.baseUrl).toBe(
        "https://www.fanatikbike.com/products/bike-builder"
      );
      expect(scraperService.maxRetries).toBe(3);
      expect(scraperService.retryDelay).toBe(2000);
      expect(scraperService.requestDelay).toBe(1000);
    });
  });

  describe("initBrowser", () => {
    test("should initialize browser with correct configuration", async () => {
      await scraperService.initBrowser();

      const puppeteer = require("puppeteer");
      expect(puppeteer.launch).toHaveBeenCalledWith({
        headless: true,
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-dev-shm-usage",
          "--disable-accelerated-2d-canvas",
          "--no-first-run",
          "--no-zygote",
          "--disable-gpu",
        ],
      });

      expect(mockPage.setUserAgent).toHaveBeenCalledWith(
        expect.stringContaining("Mozilla/5.0")
      );
      expect(mockPage.setViewport).toHaveBeenCalledWith({
        width: 1366,
        height: 768,
      });
      expect(mockPage.setExtraHTTPHeaders).toHaveBeenCalled();
    });
  });

  describe("delay", () => {
    test("should delay for specified milliseconds", async () => {
      const start = Date.now();
      await scraperService.delay(100);
      const end = Date.now();

      expect(end - start).toBeGreaterThanOrEqual(90); // Allow some variance
    });
  });

  describe("retryOperation", () => {
    test("should succeed on first attempt", async () => {
      const mockOperation = jest.fn().mockResolvedValue("success");

      const result = await scraperService.retryOperation(mockOperation, 3);

      expect(result).toBe("success");
      expect(mockOperation).toHaveBeenCalledTimes(1);
    });

    test("should retry on failure and eventually succeed", async () => {
      const mockOperation = jest
        .fn()
        .mockRejectedValueOnce(new Error("First failure"))
        .mockRejectedValueOnce(new Error("Second failure"))
        .mockResolvedValue("success");

      const result = await scraperService.retryOperation(mockOperation, 3);

      expect(result).toBe("success");
      expect(mockOperation).toHaveBeenCalledTimes(3);
    });

    test("should throw error after max retries", async () => {
      const mockOperation = jest
        .fn()
        .mockRejectedValue(new Error("Persistent failure"));

      await expect(
        scraperService.retryOperation(mockOperation, 2)
      ).rejects.toThrow("Persistent failure");

      expect(mockOperation).toHaveBeenCalledTimes(2);
    });
  });

  describe("getDefaultCategories", () => {
    test("should return correct default categories", () => {
      const categories = scraperService.getDefaultCategories();

      expect(categories).toHaveLength(7);
      expect(categories[0]).toEqual({
        id: "frame",
        name: "frame",
        displayName: "Frames",
        description: "Bicycle frames in various materials and sizes",
        sortOrder: 0,
        url: null,
      });
    });
  });

  describe("generateSampleParts", () => {
    test("should generate sample parts for frame category", () => {
      const parts = scraperService.generateSampleParts("frame");

      expect(parts).toHaveLength(3);
      expect(parts[0]).toEqual({
        name: "Carbon Road Frame",
        category: "frame",
        imageUrl: "/images/placeholder.jpg",
        price: 1200,
        weight: 1.2,
        specifications: {
          Material: "High Quality",
          Brand: "Sample Brand",
          Model: "Carbon Road Frame",
        },
        modelVariations: ["Carbon Road Frame"],
      });
    });

    test("should return empty array for unknown category", () => {
      const parts = scraperService.generateSampleParts("unknown");
      expect(parts).toEqual([]);
    });
  });

  describe("downloadImage", () => {
    test("should return placeholder for invalid URL", async () => {
      const result = await scraperService.downloadImage(
        "invalid-url",
        "test-part"
      );
      expect(result).toBe("/images/placeholder.jpg");
    });

    test("should return placeholder for placeholder URL", async () => {
      const result = await scraperService.downloadImage(
        "/images/placeholder.jpg",
        "test-part"
      );
      expect(result).toBe("/images/placeholder.jpg");
    });

    test("should handle relative URLs", async () => {
      const axios = require("axios");
      const fs = require("fs");

      // Mock successful download
      axios.mockResolvedValue({
        data: { pipe: jest.fn() },
        headers: { "content-type": "image/jpeg" },
      });

      const mockWriter = {
        on: jest.fn((event, callback) => {
          if (event === "finish") {
            setTimeout(callback, 10);
          }
        }),
      };
      fs.createWriteStream.mockReturnValue(mockWriter);

      const result = await scraperService.downloadImage(
        "/test-image.jpg",
        "test-part"
      );

      expect(axios).toHaveBeenCalledWith({
        method: "GET",
        url: "https://www.fanatikbike.com/test-image.jpg",
        responseType: "stream",
        timeout: 10000,
        headers: expect.any(Object),
      });

      expect(result).toMatch(/^\/images\/test_part_\d+\.jpg$/);
    });
  });

  describe("scrapeCategories", () => {
    test("should return default categories when none found on website", async () => {
      mockPage.evaluate.mockResolvedValue([]);

      const categories = await scraperService.scrapeCategories();

      expect(categories).toHaveLength(7);
      expect(categories[0].name).toBe("frame");
    });

    test("should return scraped categories when found", async () => {
      const mockCategories = [
        {
          id: "test-category",
          name: "test-category",
          displayName: "Test Category",
          description: "Test Category components for bike customization",
          sortOrder: 0,
          url: "http://test.com",
          selector: ".test-selector",
        },
      ];

      mockPage.evaluate.mockResolvedValue(mockCategories);

      const categories = await scraperService.scrapeCategories();

      expect(categories).toEqual(mockCategories);
      expect(mockPage.goto).toHaveBeenCalledWith(scraperService.baseUrl, {
        waitUntil: "networkidle2",
        timeout: 30000,
      });
    });
  });

  describe("scrapeParts", () => {
    test("should generate sample parts when none found", async () => {
      mockPage.evaluate.mockResolvedValue([]);

      const parts = await scraperService.scrapeParts(null, "frame");

      expect(parts).toHaveLength(3);
      expect(parts[0].name).toBe("Carbon Road Frame");
      expect(parts[0].category).toBe("frame");
    });

    test("should return scraped parts when found", async () => {
      const mockParts = [
        {
          name: "Test Frame",
          category: "frame",
          imageUrl: "/images/placeholder.jpg",
          price: 500,
          weight: 2.0,
          specifications: { material: "aluminum" },
          modelVariations: ["Test Frame"],
        },
      ];

      mockPage.evaluate.mockResolvedValue(mockParts);

      const parts = await scraperService.scrapeParts(null, "frame");

      expect(parts).toEqual(mockParts);
    });
  });

  describe("scrapeAllData", () => {
    test("should scrape all categories and parts", async () => {
      // Mock categories
      const mockCategories = [
        {
          id: "frame",
          name: "frame",
          displayName: "Frames",
          sortOrder: 0,
          url: null,
        },
      ];

      // Mock scrapeCategories to return our test categories
      jest
        .spyOn(scraperService, "scrapeCategories")
        .mockResolvedValue(mockCategories);

      // Mock scrapeParts to return test parts
      jest
        .spyOn(scraperService, "scrapeParts")
        .mockResolvedValue([
          { name: "Test Frame", category: "frame", price: 500 },
        ]);

      const result = await scraperService.scrapeAllData();

      expect(result.categories).toHaveLength(1);
      expect(result.parts).toHaveLength(1);
      expect(result.categories[0].partCount).toBe(1);
      expect(result.errors).toBeDefined();
    });

    test("should handle errors gracefully", async () => {
      // Mock scrapeCategories to succeed
      jest
        .spyOn(scraperService, "scrapeCategories")
        .mockResolvedValue([
          {
            id: "frame",
            name: "frame",
            displayName: "Frames",
            sortOrder: 0,
            url: null,
          },
        ]);

      // Mock scrapeParts to fail
      jest
        .spyOn(scraperService, "scrapeParts")
        .mockRejectedValue(new Error("Scraping failed"));

      const result = await scraperService.scrapeAllData();

      expect(result.categories).toHaveLength(1);
      expect(result.parts).toHaveLength(0);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0]).toContain("Scraping failed");
    });
  });

  describe("testScrapeCategory", () => {
    test("should test scraping for existing category", async () => {
      const mockCategories = [
        {
          id: "frame",
          name: "frame",
          displayName: "Frames",
          sortOrder: 0,
          url: null,
        },
      ];
      const mockParts = [{ name: "Test Frame", category: "frame", price: 500 }];

      jest
        .spyOn(scraperService, "scrapeCategories")
        .mockResolvedValue(mockCategories);
      jest.spyOn(scraperService, "scrapeParts").mockResolvedValue(mockParts);

      const result = await scraperService.testScrapeCategory("frame");

      expect(result.category.name).toBe("frame");
      expect(result.parts).toHaveLength(1);
    });

    test("should return null for non-existing category", async () => {
      jest.spyOn(scraperService, "scrapeCategories").mockResolvedValue([]);

      const result = await scraperService.testScrapeCategory("nonexistent");

      expect(result).toBeNull();
    });
  });
});
