const express = require("express");
const Badge = require("../models/Badge");
const User = require("../models/User");
const { auth } = require("../middleware/auth");

const router = express.Router();

// @route   GET /api/badges
// @desc    Get all badges
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { category, rarity } = req.query;

    const filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (rarity) {
      filter.rarity = rarity;
    }

    const badges = await Badge.find(filter)
      .sort({ rarity: 1, requiredValue: 1 })
      .populate("earnedCount");

    res.json({
      success: true,
      data: { badges },
    });
  } catch (error) {
    console.error("Get badges error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_BADGES_FAILED",
        message: "Failed to get badges",
      },
    });
  }
});

// @route   GET /api/badges/user/:userId
// @desc    Get user's badge progress
// @access  Public
router.get("/user/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate(
      "badges.badgeId"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        error: {
          code: "USER_NOT_FOUND",
          message: "User not found",
        },
      });
    }

    const badgeProgress = await Badge.getUserProgress(user);

    res.json({
      success: true,
      data: {
        userId: user._id,
        username: user.username,
        badgeProgress,
        earnedCount: user.badges.length,
        totalBadges: badgeProgress.length,
      },
    });
  } catch (error) {
    console.error("Get user badges error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_USER_BADGES_FAILED",
        message: "Failed to get user badges",
      },
    });
  }
});

// @route   GET /api/badges/my-progress
// @desc    Get current user's badge progress
// @access  Private
router.get("/my-progress", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate(
      "badges.badgeId"
    );

    const badgeProgress = await Badge.getUserProgress(user);

    res.json({
      success: true,
      data: {
        badgeProgress,
        earnedCount: user.badges.length,
        totalBadges: badgeProgress.length,
      },
    });
  } catch (error) {
    console.error("Get my badge progress error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_BADGE_PROGRESS_FAILED",
        message: "Failed to get badge progress",
      },
    });
  }
});

// @route   POST /api/badges/check-qualification
// @desc    Check if user qualifies for new badges
// @access  Private
router.post("/check-qualification", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate(
      "badges.badgeId"
    );

    const qualifiedBadges = await Badge.checkUserQualification(user);

    // Award qualified badges
    const newBadges = [];
    for (const badge of qualifiedBadges) {
      await user.addBadge(badge._id);
      newBadges.push({
        id: badge._id,
        name: badge.name,
        description: badge.description,
        icon: badge.icon,
        rarity: badge.rarity,
        unlockMessage: badge.unlockMessage,
      });
    }

    res.json({
      success: true,
      data: {
        newBadges,
        message:
          newBadges.length > 0
            ? `Congratulations! You earned ${newBadges.length} new badge${
                newBadges.length > 1 ? "s" : ""
              }!`
            : "No new badges earned at this time",
      },
    });
  } catch (error) {
    console.error("Check badge qualification error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "CHECK_QUALIFICATION_FAILED",
        message: "Failed to check badge qualification",
      },
    });
  }
});

// @route   GET /api/badges/:id
// @desc    Get single badge details
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const badge = await Badge.findById(req.params.id).populate("earnedCount");

    if (!badge) {
      return res.status(404).json({
        success: false,
        error: {
          code: "BADGE_NOT_FOUND",
          message: "Badge not found",
        },
      });
    }

    res.json({
      success: true,
      data: { badge },
    });
  } catch (error) {
    console.error("Get badge error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_BADGE_FAILED",
        message: "Failed to get badge",
      },
    });
  }
});

module.exports = router;
