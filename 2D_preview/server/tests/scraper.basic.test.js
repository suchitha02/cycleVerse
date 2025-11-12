const ScraperService = require("../services/scraperService");

// Simple tests without complex mocking
describe("ScraperService Basic Tests", () => {
  let scraperService;

  beforeEach(() => {
    scraperService = new ScraperService();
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

  describe("delay", () => {
    test("should delay for specified milliseconds", async () => {
      const start = Date.now();
      await scraperService.delay(50);
      const end = Date.now();

      expect(end - start).toBeGreaterThanOrEqual(40); // Allow some variance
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

      // Check all category names
      const categoryNames = categories.map((c) => c.name);
      expect(categoryNames).toEqual([
        "frame",
        "wheels",
        "tyres",
        "handlebars",
        "saddle",
        "brakes",
        "accessories",
      ]);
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

    test("should generate sample parts for wheels category", () => {
      const parts = scraperService.generateSampleParts("wheels");

      expect(parts).toHaveLength(3);
      expect(parts[0].name).toBe("Carbon Wheelset");
      expect(parts[0].category).toBe("wheels");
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

    test("should return placeholder for empty URL", async () => {
      const result = await scraperService.downloadImage("", "test-part");
      expect(result).toBe("/images/placeholder.jpg");
    });

    test("should return placeholder for null URL", async () => {
      const result = await scraperService.downloadImage(null, "test-part");
      expect(result).toBe("/images/placeholder.jpg");
    });
  });

  describe("retryOperation", () => {
    test("should succeed on first attempt", async () => {
      const mockOperation = jest.fn().mockResolvedValue("success");

      const result = await scraperService.retryOperation(mockOperation, 3);

      expect(result).toBe("success");
      expect(mockOperation).toHaveBeenCalledTimes(1);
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
});
