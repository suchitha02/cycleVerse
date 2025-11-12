const express = require("express");
const router = express.Router();
const { populatePartsFromImages } = require("../utils/populatePartsFromImages");

// POST /api/admin/populate-parts - Populate parts from images
router.post("/populate-parts", async (req, res) => {
  try {
    console.log("📥 Received request to populate parts from images");

    await populatePartsFromImages();

    res.json({
      success: true,
      message: "Parts populated successfully from images",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error populating parts:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "POPULATE_ERROR",
        message: error.message,
      },
      timestamp: new Date().toISOString(),
    });
  }
});

module.exports = router;
