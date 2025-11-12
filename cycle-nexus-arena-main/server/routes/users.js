const express = require("express");
const User = require("../models/User");
const Build = require("../models/Build");
const { auth } = require("../middleware/auth");

const router = express.Router();

// @route   GET /api/users/profile/:userId
// @desc    Get user profile
// @access  Public
router.get("/profile/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .populate("badges.badgeId", "name icon rarity description")
      .select("-password -email");

    if (!user) {
      return res.status(404).json({
        success: false,
        error: {
          code: "USER_NOT_FOUND",
          message: "User not found",
        },
      });
    }

    // Check privacy settings
    if (user.preferences.profileVisibility === "private") {
      return res.status(403).json({
        success: false,
        error: {
          code: "PROFILE_PRIVATE",
          message: "This profile is private",
        },
      });
    }

    // Get user's public builds
    const builds = await Build.find({
      userId: user._id,
      isPublic: true,
      isActive: true,
    })
      .sort({ createdAt: -1 })
      .limit(6)
      .select("title imageUrl likes views createdAt category");

    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          username: user.username,
          avatar: user.avatar,
          region: user.region,
          bio: user.bio,
          stats: user.preferences.showStats ? user.stats : null,
          badges: user.badges,
          badgeCount: user.badgeCount,
          joinedAt: user.createdAt,
          lastActive: user.lastActive,
        },
        recentBuilds: builds,
        buildCount: builds.length,
      },
    });
  } catch (error) {
    console.error("Get user profile error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_PROFILE_FAILED",
        message: "Failed to get user profile",
      },
    });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put("/profile", auth, async (req, res) => {
  try {
    const { bio, avatar, preferences } = req.body;

    const updateData = {};

    if (bio !== undefined) {
      if (bio.length > 500) {
        return res.status(400).json({
          success: false,
          error: {
            code: "BIO_TOO_LONG",
            message: "Bio cannot exceed 500 characters",
          },
        });
      }
      updateData.bio = bio;
    }

    if (avatar !== undefined) {
      updateData.avatar = avatar;
    }

    if (preferences) {
      updateData.preferences = {
        ...updateData.preferences,
        ...preferences,
      };
    }

    const user = await User.findByIdAndUpdate(req.user.userId, updateData, {
      new: true,
      runValidators: true,
    })
      .populate("badges.badgeId", "name icon rarity description")
      .select("-password");

    res.json({
      success: true,
      message: "Profile updated successfully",
      data: { user },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "UPDATE_PROFILE_FAILED",
        message: "Failed to update profile",
      },
    });
  }
});

// @route   GET /api/users/builds/:userId
// @desc    Get user's builds
// @access  Public
router.get("/builds/:userId", async (req, res) => {
  try {
    const { page = 1, limit = 12, category, sort = "latest" } = req.query;

    // Check if user exists
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: {
          code: "USER_NOT_FOUND",
          message: "User not found",
        },
      });
    }

    // Build filter
    const filter = {
      userId: req.params.userId,
      isActive: true,
    };

    // Only show public builds unless it's the user's own profile
    if (!req.user || req.user.userId !== req.params.userId) {
      filter.isPublic = true;
    }

    if (category && category !== "all") {
      filter.category = category;
    }

    // Build sort
    let sortObj = {};
    switch (sort) {
      case "popular":
        sortObj = { likes: -1 };
        break;
      case "views":
        sortObj = { views: -1 };
        break;
      case "oldest":
        sortObj = { createdAt: 1 };
        break;
      default:
        sortObj = { createdAt: -1 };
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const builds = await Build.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(parseInt(limit))
      .populate("challengeId", "name theme");

    const total = await Build.countDocuments(filter);

    res.json({
      success: true,
      data: {
        builds,
        user: {
          id: user._id,
          username: user.username,
          avatar: user.avatar,
        },
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / parseInt(limit)),
          total,
          hasNext: skip + builds.length < total,
          hasPrev: parseInt(page) > 1,
        },
      },
    });
  } catch (error) {
    console.error("Get user builds error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_USER_BUILDS_FAILED",
        message: "Failed to get user builds",
      },
    });
  }
});

// @route   GET /api/users/stats/:userId
// @desc    Get user statistics
// @access  Public
router.get("/stats/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select(
      "username avatar region stats preferences"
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

    // Check if stats are public
    if (!user.preferences.showStats) {
      return res.status(403).json({
        success: false,
        error: {
          code: "STATS_PRIVATE",
          message: "User statistics are private",
        },
      });
    }

    // Get additional build statistics
    const buildStats = await Build.aggregate([
      {
        $match: {
          userId: user._id,
          isPublic: true,
          isActive: true,
        },
      },
      {
        $group: {
          _id: null,
          totalBuilds: { $sum: 1 },
          totalLikes: { $sum: "$likes" },
          totalViews: { $sum: "$views" },
          avgLikes: { $avg: "$likes" },
          maxLikes: { $max: "$likes" },
          categories: { $addToSet: "$category" },
        },
      },
    ]);

    const stats = buildStats[0] || {
      totalBuilds: 0,
      totalLikes: 0,
      totalViews: 0,
      avgLikes: 0,
      maxLikes: 0,
      categories: [],
    };

    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          username: user.username,
          avatar: user.avatar,
          region: user.region,
        },
        stats: {
          ...user.stats.toObject(),
          buildStats: {
            totalBuilds: stats.totalBuilds,
            totalLikes: stats.totalLikes,
            totalViews: stats.totalViews,
            avgLikes: Math.round(stats.avgLikes * 100) / 100,
            maxLikes: stats.maxLikes,
            categoriesBuilt: stats.categories.length,
          },
        },
      },
    });
  } catch (error) {
    console.error("Get user stats error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_USER_STATS_FAILED",
        message: "Failed to get user statistics",
      },
    });
  }
});

module.exports = router;
