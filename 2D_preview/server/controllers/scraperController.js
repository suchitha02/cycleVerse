const ScraperService = require("../services/scraperService");
const Part = require("../models/Part");
const Category = require("../models/Category");
const { sendSuccess, sendError } = require("../utils/responseHelper");
const ApiError = require("../utils/ApiError");

class ScraperController {
  constructor() {
    this.scraperService = new ScraperService();
    this.scrapingInProgress = false;
    this.scrapingProgress = {
      status: "idle",
      currentCategory: null,
      categoriesProcessed: 0,
      totalCategories: 0,
      partsFound: 0,
      errors: [],
      startTime: null,
      endTime: null,
    };
  }

  triggerScraping = async (req, res, next) => {
    try {
      // Check if scraping is already in progress
      if (this.scrapingInProgress) {
        return next(
          new ApiError(
            "Scraping is already in progress",
            409,
            "SCRAPING_IN_PROGRESS"
          )
        );
      }

      console.log("🚀 Scraping request received");

      // Set scraping in progress
      this.scrapingInProgress = true;
      this.scrapingProgress = {
        status: "running",
        currentCategory: null,
        categoriesProcessed: 0,
        totalCategories: 0,
        partsFound: 0,
        errors: [],
        startTime: new Date(),
        endTime: null,
      };

      // Send immediate response that scraping has started
      sendSuccess(
        res,
        {
          message: "Scraping started successfully",
          status: "running",
          progress: this.scrapingProgress,
        },
        "Scraping initiated",
        202
      );

      // Run scraping in background
      this.runScrapingProcess().catch((error) => {
        console.error("Background scraping failed:", error);
        this.scrapingInProgress = false;
        this.scrapingProgress.status = "error";
        this.scrapingProgress.errors.push(error.message);
        this.scrapingProgress.endTime = new Date();
      });
    } catch (error) {
      this.scrapingInProgress = false;
      console.error("Scraping error:", error);
      next(new ApiError("Failed to start scraping", 500, "SCRAPING_ERROR"));
    }
  };

  async runScrapingProcess() {
    try {
      const scrapedData = await this.scraperService.scrapeAllData();

      this.scrapingProgress.totalCategories = scrapedData.categories.length;
      this.scrapingProgress.errors = scrapedData.errors || [];

      // Save categories to database
      const savedCategories = [];
      for (const categoryData of scrapedData.categories) {
        this.scrapingProgress.currentCategory = categoryData.displayName;

        const category = await Category.findOneAndUpdate(
          { name: categoryData.name },
          {
            ...categoryData,
            isActive: true,
            updatedAt: new Date(),
          },
          { upsert: true, new: true }
        );
        savedCategories.push(category);
        this.scrapingProgress.categoriesProcessed++;
      }

      // Save parts to database
      const savedParts = [];
      for (const partData of scrapedData.parts) {
        // Add positioning data based on category
        const positionData = this.getPartPositioning(partData.category);

        const part = await Part.findOneAndUpdate(
          { name: partData.name, category: partData.category },
          {
            ...partData,
            ...positionData,
            isActive: true,
            createdAt: partData.createdAt || new Date(),
            updatedAt: new Date(),
          },
          { upsert: true, new: true }
        );
        savedParts.push(part);
      }

      // Update category part counts
      for (const category of savedCategories) {
        const partCount = await Part.countDocuments({
          category: category.name,
          isActive: true,
        });
        await Category.findByIdAndUpdate(category._id, { partCount });
      }

      // Mark scraping as completed
      this.scrapingProgress.status = "completed";
      this.scrapingProgress.partsFound = savedParts.length;
      this.scrapingProgress.endTime = new Date();
      this.scrapingInProgress = false;

      console.log(
        `✅ Scraping completed: ${savedCategories.length} categories, ${savedParts.length} parts`
      );
    } catch (error) {
      this.scrapingProgress.status = "error";
      this.scrapingProgress.errors.push(error.message);
      this.scrapingProgress.endTime = new Date();
      this.scrapingInProgress = false;
      throw error;
    }
  }

  getScrapingStatus = async (req, res, next) => {
    try {
      const categoryCount = await Category.countDocuments({ isActive: true });
      const partCount = await Part.countDocuments({ isActive: true });
      const lastUpdated = await this.getLastUpdateTime();

      const status = {
        database: {
          categories: categoryCount,
          parts: partCount,
          lastUpdated: lastUpdated,
        },
        scraping: {
          inProgress: this.scrapingInProgress,
          progress: this.scrapingProgress,
        },
        service: {
          baseUrl: "https://www.fanatikbike.com/products/bike-builder",
          status: "ready",
        },
      };

      sendSuccess(res, status);
    } catch (error) {
      console.error("Scraping status error:", error);
      next(
        new ApiError(`Failed to get scraping status: ${error.message}`, 500)
      );
    }
  };

  async getLastUpdateTime() {
    try {
      const latestPart = await Part.findOne({ isActive: true }).sort({
        updatedAt: -1,
      });
      return latestPart ? latestPart.updatedAt : null;
    } catch (error) {
      return null;
    }
  }

  testScrapeCategory = async (req, res, next) => {
    try {
      const { categoryName } = req.params;

      if (!categoryName) {
        return next(
          new ApiError("Category name is required", 400, "MISSING_CATEGORY")
        );
      }

      console.log(`🧪 Testing scrape for category: ${categoryName}`);

      const result = await this.scraperService.testScrapeCategory(categoryName);

      if (!result) {
        return next(
          new ApiError(
            `Category '${categoryName}' not found`,
            404,
            "CATEGORY_NOT_FOUND"
          )
        );
      }

      sendSuccess(res, {
        category: result.category,
        partsFound: result.parts.length,
        parts: result.parts.slice(0, 5), // Return first 5 parts as sample
        message: `Test scraping completed for ${categoryName}`,
      });
    } catch (error) {
      console.error(
        `Test scraping error for ${req.params.categoryName}:`,
        error
      );
      next(
        new ApiError(
          `Failed to test scrape category: ${error.message}`,
          500,
          "TEST_SCRAPING_ERROR"
        )
      );
    }
  };

  clearScrapedData = async (req, res, next) => {
    try {
      const { confirm } = req.body;

      if (confirm !== "DELETE_ALL_DATA") {
        return next(
          new ApiError(
            "Confirmation required. Send { confirm: 'DELETE_ALL_DATA' }",
            400,
            "CONFIRMATION_REQUIRED"
          )
        );
      }

      if (this.scrapingInProgress) {
        return next(
          new ApiError(
            "Cannot clear data while scraping is in progress",
            409,
            "SCRAPING_IN_PROGRESS"
          )
        );
      }

      // Delete all parts and categories
      const deletedParts = await Part.deleteMany({});
      const deletedCategories = await Category.deleteMany({});

      // Reset progress
      this.scrapingProgress = {
        status: "idle",
        currentCategory: null,
        categoriesProcessed: 0,
        totalCategories: 0,
        partsFound: 0,
        errors: [],
        startTime: null,
        endTime: null,
      };

      sendSuccess(res, {
        deletedParts: deletedParts.deletedCount,
        deletedCategories: deletedCategories.deletedCount,
        message: "All scraped data cleared successfully",
      });
    } catch (error) {
      console.error("Clear data error:", error);
      next(
        new ApiError("Failed to clear scraped data", 500, "CLEAR_DATA_ERROR")
      );
    }
  };

  getScrapingLogs = async (req, res, next) => {
    try {
      const { limit = 100 } = req.query;

      // In a production app, you'd store logs in database or file
      // For now, return the current progress and any errors
      const logs = {
        currentProgress: this.scrapingProgress,
        recentErrors: this.scrapingProgress.errors.slice(-parseInt(limit)),
        systemInfo: {
          nodeVersion: process.version,
          platform: process.platform,
          uptime: process.uptime(),
          memoryUsage: process.memoryUsage(),
        },
      };

      sendSuccess(res, logs);
    } catch (error) {
      next(new ApiError("Failed to get scraping logs", 500));
    }
  };

  getPartPositioning(category) {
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
}

module.exports = new ScraperController();
