const express = require("express");
const router = express.Router();
const scraperController = require("../controllers/scraperController");

// @route   POST /api/scraper/scrape
// @desc    Trigger scraping of Fanatik Bike catalog
router.post("/scrape", scraperController.triggerScraping);

// @route   GET /api/scraper/status
// @desc    Get scraping status and statistics
router.get("/status", scraperController.getScrapingStatus);

// @route   GET /api/scraper/test/:categoryName
// @desc    Test scraping for a specific category
router.get("/test/:categoryName", scraperController.testScrapeCategory);

// @route   DELETE /api/scraper/clear
// @desc    Clear all scraped data (requires confirmation)
router.delete("/clear", scraperController.clearScrapedData);

// @route   GET /api/scraper/logs
// @desc    Get scraping logs and system information
router.get("/logs", scraperController.getScrapingLogs);

module.exports = router;
