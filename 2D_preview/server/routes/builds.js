const express = require("express");
const router = express.Router();
const Build = require("../models/Build");

// Get all builds
router.get("/", async (req, res) => {
  try {
    const builds = await Build.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: builds,
    });
  } catch (error) {
    console.error("Error fetching builds:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch builds",
      error: error.message,
    });
  }
});

// Get a specific build by ID
router.get("/:id", async (req, res) => {
  try {
    const build = await Build.findById(req.params.id);
    if (!build) {
      return res.status(404).json({
        success: false,
        message: "Build not found",
      });
    }
    res.json({
      success: true,
      data: build,
    });
  } catch (error) {
    console.error("Error fetching build:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch build",
      error: error.message,
    });
  }
});

// Save a new build
router.post("/", async (req, res) => {
  try {
    const { name, parts, frame, stats, metadata } = req.body;

    const build = new Build({
      name:
        name ||
        `Build ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
      parts: parts || [],
      frame: frame || null,
      stats: stats || {
        totalParts: 0,
        totalPrice: 0,
        totalWeight: 0,
        buildProgress: 0,
      },
      metadata: metadata || {},
    });

    const savedBuild = await build.save();

    res.status(201).json({
      success: true,
      message: "Build saved successfully!",
      data: savedBuild,
    });
  } catch (error) {
    console.error("Error saving build:", error);
    res.status(500).json({
      success: false,
      message: "Failed to save build",
      error: error.message,
    });
  }
});

// Update an existing build
router.put("/:id", async (req, res) => {
  try {
    const { name, parts, frame, stats, metadata } = req.body;

    const updatedBuild = await Build.findByIdAndUpdate(
      req.params.id,
      {
        name,
        parts,
        frame,
        stats,
        metadata,
      },
      { new: true, runValidators: true }
    );

    if (!updatedBuild) {
      return res.status(404).json({
        success: false,
        message: "Build not found",
      });
    }

    res.json({
      success: true,
      message: "Build updated successfully!",
      data: updatedBuild,
    });
  } catch (error) {
    console.error("Error updating build:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update build",
      error: error.message,
    });
  }
});

// Delete a build
router.delete("/:id", async (req, res) => {
  try {
    const deletedBuild = await Build.findByIdAndDelete(req.params.id);

    if (!deletedBuild) {
      return res.status(404).json({
        success: false,
        message: "Build not found",
      });
    }

    res.json({
      success: true,
      message: "Build deleted successfully!",
      data: deletedBuild,
    });
  } catch (error) {
    console.error("Error deleting build:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete build",
      error: error.message,
    });
  }
});

module.exports = router;
