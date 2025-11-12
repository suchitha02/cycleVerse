const express = require("express");
const Build = require("../models/Build");
const User = require("../models/User");
const Badge = require("../models/Badge");
const { auth } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { validateBuild } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/builds
// @desc    Get all public builds with filtering and pagination
// @access  Public
router.get("/", async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      tags,
      sort = "latest",
      search,
      userId,
    } = req.query;

    // Build filter object
    const filter = {
      isPublic: true,
      isActive: true,
    };

    if (category && category !== "all") {
      filter.category = category;
    }

    if (tags) {
      const tagArray = tags.split(",").map((tag) => tag.trim().toLowerCase());
      filter.tags = { $in: tagArray };
    }

    if (userId) {
      filter.userId = userId;
    }

    // Build sort object
    let sortObj = {};
    switch (sort) {
      case "popular":
        sortObj = { likes: -1, views: -1 };
        break;
      case "trending":
        // Builds from last 7 days sorted by engagement
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        filter.createdAt = { $gte: weekAgo };
        sortObj = { likes: -1, views: -1 };
        break;
      case "oldest":
        sortObj = { createdAt: 1 };
        break;
      case "latest":
      default:
        sortObj = { createdAt: -1 };
        break;
    }

    // Handle search
    let query;
    if (search) {
      query = Build.searchBuilds(search, filter);
    } else {
      query = Build.find(filter).sort(sortObj);
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const builds = await query
      .skip(skip)
      .limit(parseInt(limit))
      .populate("userId", "username avatar region")
      .populate("challengeId", "name theme")
      .lean();

    // Get total count for pagination
    const total = await Build.countDocuments(filter);

    res.json({
      success: true,
      data: {
        builds,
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
    console.error("Get builds error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_BUILDS_FAILED",
        message: "Failed to get builds",
      },
    });
  }
});

// @route   GET /api/builds/trending
// @desc    Get trending builds
// @access  Public
router.get("/trending", async (req, res) => {
  try {
    const { limit = 10, days = 7 } = req.query;

    const builds = await Build.getTrending(parseInt(limit), parseInt(days));

    res.json({
      success: true,
      data: { builds },
    });
  } catch (error) {
    console.error("Get trending builds error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_TRENDING_FAILED",
        message: "Failed to get trending builds",
      },
    });
  }
});

// @route   GET /api/builds/popular
// @desc    Get popular builds
// @access  Public
router.get("/popular", async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const builds = await Build.getPopular(parseInt(limit));

    res.json({
      success: true,
      data: { builds },
    });
  } catch (error) {
    console.error("Get popular builds error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_POPULAR_FAILED",
        message: "Failed to get popular builds",
      },
    });
  }
});

// @route   GET /api/builds/:id
// @desc    Get single build by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const build = await Build.findById(req.params.id)
      .populate("userId", "username avatar region stats")
      .populate("challengeId", "name theme status")
      .populate("comments.userId", "username avatar");

    if (!build) {
      return res.status(404).json({
        success: false,
        error: {
          code: "BUILD_NOT_FOUND",
          message: "Build not found",
        },
      });
    }

    // Check if build is public or user owns it
    if (
      !build.isPublic &&
      (!req.user || build.userId._id.toString() !== req.user.userId)
    ) {
      return res.status(403).json({
        success: false,
        error: {
          code: "ACCESS_DENIED",
          message: "This build is private",
        },
      });
    }

    // Add view if user is authenticated or track by IP
    const userId = req.user ? req.user.userId : null;
    const ipAddress = req.ip;
    await build.addView(userId, ipAddress);

    res.json({
      success: true,
      data: { build },
    });
  } catch (error) {
    console.error("Get build error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_BUILD_FAILED",
        message: "Failed to get build",
      },
    });
  }
});

// @route   POST /api/builds
// @desc    Create a new build
// @access  Private
router.post(
  "/",
  auth,
  upload.single("image"),
  validateBuild,
  async (req, res) => {
    try {
      const {
        title,
        description,
        category,
        tags,
        components,
        specifications,
        isPublic = true,
        challengeId,
        buildData,
      } = req.body;

      // Handle image upload
      let imageUrl = req.body.imageUrl;
      if (req.file) {
        imageUrl = `/uploads/${req.file.filename}`;
      }

      if (!imageUrl) {
        return res.status(400).json({
          success: false,
          error: {
            code: "IMAGE_REQUIRED",
            message: "Build image is required",
          },
        });
      }

      // Create build
      const build = new Build({
        title,
        description,
        userId: req.user.userId,
        imageUrl,
        category,
        tags: tags
          ? tags.split(",").map((tag) => tag.trim().toLowerCase())
          : [],
        components: JSON.parse(components || "{}"),
        specifications: JSON.parse(specifications || "{}"),
        isPublic,
        challengeId: challengeId || null,
        buildData: JSON.parse(buildData || "{}"),
      });

      await build.save();

      // Update user stats
      const user = await User.findById(req.user.userId);
      await user.updateStats("buildsCount");

      // Update category-specific stats
      if (category) {
        const categoryStatMap = {
          speed: "speedBuilds",
          mountain: "mountainBuilds",
          urban: "urbanBuilds",
          electric: "electricBuilds",
          vintage: "vintageBuilds",
        };

        const statField = categoryStatMap[category];
        if (statField) {
          await user.updateStats(statField);
        }
      }

      // Check for new badges
      const newBadges = await Badge.checkUserQualification(user);
      for (const badge of newBadges) {
        await user.addBadge(badge._id);
      }

      // Populate the created build
      await build.populate("userId", "username avatar region");

      res.status(201).json({
        success: true,
        message: "Build created successfully",
        data: {
          build,
          newBadges: newBadges.map((badge) => ({
            id: badge._id,
            name: badge.name,
            description: badge.description,
            icon: badge.icon,
            rarity: badge.rarity,
          })),
        },
      });
    } catch (error) {
      console.error("Create build error:", error);
      res.status(500).json({
        success: false,
        error: {
          code: "CREATE_BUILD_FAILED",
          message: "Failed to create build",
        },
      });
    }
  }
);

// @route   POST /api/builds/:id/like
// @desc    Like/unlike a build
// @access  Private
router.post("/:id/like", auth, async (req, res) => {
  try {
    const build = await Build.findById(req.params.id);

    if (!build) {
      return res.status(404).json({
        success: false,
        error: {
          code: "BUILD_NOT_FOUND",
          message: "Build not found",
        },
      });
    }

    // Check if user already liked this build
    const existingLike = build.likedBy.find(
      (like) => like.userId.toString() === req.user.userId
    );

    let action;
    if (existingLike) {
      // Unlike
      await build.removeLike(req.user.userId);
      action = "unliked";
    } else {
      // Like
      await build.addLike(req.user.userId);
      action = "liked";

      // Update build owner's stats
      const buildOwner = await User.findById(build.userId);
      if (buildOwner) {
        await buildOwner.updateStats("totalLikes");

        // Check for new badges
        const newBadges = await Badge.checkUserQualification(buildOwner);
        for (const badge of newBadges) {
          await buildOwner.addBadge(badge._id);
        }
      }
    }

    res.json({
      success: true,
      message: `Build ${action} successfully`,
      data: {
        action,
        likes: build.likes,
        isLiked: action === "liked",
      },
    });
  } catch (error) {
    console.error("Like build error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "LIKE_BUILD_FAILED",
        message: "Failed to like build",
      },
    });
  }
});

// @route   POST /api/builds/:id/comment
// @desc    Add comment to build
// @access  Private
router.post("/:id/comment", auth, async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: "COMMENT_REQUIRED",
          message: "Comment text is required",
        },
      });
    }

    const build = await Build.findById(req.params.id);

    if (!build) {
      return res.status(404).json({
        success: false,
        error: {
          code: "BUILD_NOT_FOUND",
          message: "Build not found",
        },
      });
    }

    await build.addComment(req.user.userId, text.trim());

    // Populate the updated build with comments
    await build.populate("comments.userId", "username avatar");

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      data: {
        comments: build.comments,
        commentCount: build.commentCount,
      },
    });
  } catch (error) {
    console.error("Add comment error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "ADD_COMMENT_FAILED",
        message: "Failed to add comment",
      },
    });
  }
});

module.exports = router;
