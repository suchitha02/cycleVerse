const express = require("express");
const User = require("../models/User");
const Build = require("../models/Build");

const router = express.Router();

// @route   GET /api/leaderboard
// @desc    Get global leaderboard
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { limit = 10, sortBy = "totalLikes", region, timeframe } = req.query;

    // Build filter
    const filter = { isActive: true };

    if (region && region !== "all") {
      filter.region = region;
    }

    // Build sort field
    let sortField = "stats.totalLikes";
    switch (sortBy) {
      case "buildsCount":
        sortField = "stats.buildsCount";
        break;
      case "challengesWon":
        sortField = "stats.challengesWon";
        break;
      case "totalScore":
        // Custom scoring: likes + (challenges won * 100) + (badges * 50)
        break;
      default:
        sortField = "stats.totalLikes";
    }

    let users;

    if (sortBy === "totalScore") {
      // Use aggregation for custom scoring
      users = await User.aggregate([
        { $match: filter },
        {
          $addFields: {
            totalScore: {
              $add: [
                "$stats.totalLikes",
                { $multiply: ["$stats.challengesWon", 100] },
                { $multiply: [{ $size: "$badges" }, 50] },
              ],
            },
          },
        },
        { $sort: { totalScore: -1 } },
        { $limit: parseInt(limit) },
        {
          $lookup: {
            from: "badges",
            localField: "badges.badgeId",
            foreignField: "_id",
            as: "badgeDetails",
          },
        },
        {
          $project: {
            username: 1,
            avatar: 1,
            region: 1,
            stats: 1,
            totalScore: 1,
            badgeCount: { $size: "$badges" },
            createdAt: 1,
          },
        },
      ]);
    } else {
      // Regular query with population
      users = await User.find(filter)
        .sort({ [sortField]: -1 })
        .limit(parseInt(limit))
        .populate("badges.badgeId", "name icon rarity")
        .select("username avatar region stats createdAt");
    }

    // Add rank to each user
    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      user: {
        id: user._id,
        username: user.username,
        avatar: user.avatar,
        region: user.region,
      },
      stats: user.stats,
      totalLikes: user.stats.totalLikes,
      buildsCount: user.stats.buildsCount,
      challengesWon: user.stats.challengesWon,
      badges: user.badgeCount || user.badges?.length || 0,
      totalScore: user.totalScore || user.stats.totalLikes,
      joinedAt: user.createdAt,
    }));

    res.json({
      success: true,
      data: {
        leaderboard,
        meta: {
          sortBy,
          region: region || "all",
          limit: parseInt(limit),
          total: leaderboard.length,
        },
      },
    });
  } catch (error) {
    console.error("Get leaderboard error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_LEADERBOARD_FAILED",
        message: "Failed to get leaderboard",
      },
    });
  }
});

// @route   GET /api/leaderboard/builds
// @desc    Get leaderboard based on build metrics
// @access  Public
router.get("/builds", async (req, res) => {
  try {
    const { limit = 10, sortBy = "likes", timeframe = "all" } = req.query;

    // Build date filter for timeframe
    let dateFilter = {};
    if (timeframe !== "all") {
      const now = new Date();
      switch (timeframe) {
        case "week":
          dateFilter.createdAt = {
            $gte: new Date(now.setDate(now.getDate() - 7)),
          };
          break;
        case "month":
          dateFilter.createdAt = {
            $gte: new Date(now.setMonth(now.getMonth() - 1)),
          };
          break;
        case "year":
          dateFilter.createdAt = {
            $gte: new Date(now.setFullYear(now.getFullYear() - 1)),
          };
          break;
      }
    }

    // Aggregate builds by user
    const pipeline = [
      {
        $match: {
          isPublic: true,
          isActive: true,
          ...dateFilter,
        },
      },
      {
        $group: {
          _id: "$userId",
          totalLikes: { $sum: "$likes" },
          totalViews: { $sum: "$views" },
          buildCount: { $sum: 1 },
          avgLikes: { $avg: "$likes" },
          maxLikes: { $max: "$likes" },
          builds: {
            $push: {
              id: "$_id",
              title: "$title",
              likes: "$likes",
              views: "$views",
            },
          },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: "$user",
      },
      {
        $match: {
          "user.isActive": true,
        },
      },
    ];

    // Add sorting
    let sortStage = {};
    switch (sortBy) {
      case "views":
        sortStage = { totalViews: -1 };
        break;
      case "builds":
        sortStage = { buildCount: -1 };
        break;
      case "avgLikes":
        sortStage = { avgLikes: -1 };
        break;
      default:
        sortStage = { totalLikes: -1 };
    }

    pipeline.push({ $sort: sortStage }, { $limit: parseInt(limit) });

    const results = await Build.aggregate(pipeline);

    // Format response
    const leaderboard = results.map((result, index) => ({
      rank: index + 1,
      user: {
        id: result.user._id,
        username: result.user.username,
        avatar: result.user.avatar,
        region: result.user.region,
      },
      metrics: {
        totalLikes: result.totalLikes,
        totalViews: result.totalViews,
        buildCount: result.buildCount,
        avgLikes: Math.round(result.avgLikes * 100) / 100,
        maxLikes: result.maxLikes,
      },
      topBuilds: result.builds.sort((a, b) => b.likes - a.likes).slice(0, 3),
    }));

    res.json({
      success: true,
      data: {
        leaderboard,
        meta: {
          sortBy,
          timeframe,
          limit: parseInt(limit),
          total: leaderboard.length,
        },
      },
    });
  } catch (error) {
    console.error("Get build leaderboard error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_BUILD_LEADERBOARD_FAILED",
        message: "Failed to get build leaderboard",
      },
    });
  }
});

// @route   GET /api/leaderboard/regions
// @desc    Get leaderboard by regions
// @access  Public
router.get("/regions", async (req, res) => {
  try {
    const regionStats = await User.aggregate([
      {
        $match: { isActive: true },
      },
      {
        $group: {
          _id: "$region",
          userCount: { $sum: 1 },
          totalLikes: { $sum: "$stats.totalLikes" },
          totalBuilds: { $sum: "$stats.buildsCount" },
          totalChallengesWon: { $sum: "$stats.challengesWon" },
          avgLikes: { $avg: "$stats.totalLikes" },
          topUsers: {
            $push: {
              id: "$_id",
              username: "$username",
              avatar: "$avatar",
              totalLikes: "$stats.totalLikes",
              buildsCount: "$stats.buildsCount",
            },
          },
        },
      },
      {
        $addFields: {
          topUsers: {
            $slice: [
              {
                $sortArray: { input: "$topUsers", sortBy: { totalLikes: -1 } },
              },
              3,
            ],
          },
        },
      },
      {
        $sort: { totalLikes: -1 },
      },
    ]);

    res.json({
      success: true,
      data: {
        regionStats,
        meta: {
          totalRegions: regionStats.length,
          generatedAt: new Date().toISOString(),
        },
      },
    });
  } catch (error) {
    console.error("Get region leaderboard error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_REGION_LEADERBOARD_FAILED",
        message: "Failed to get region leaderboard",
      },
    });
  }
});

module.exports = router;
