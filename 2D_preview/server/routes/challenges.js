const express = require("express");
const Challenge = require("../models/Challenge");
const User = require("../models/User");
const { UserActivity } = require("../models/Analytics");
const router = express.Router();

// @route   GET /api/challenges
// @desc    Get all active challenges
router.get("/", async (req, res) => {
  try {
    const { type, difficulty, featured } = req.query;

    let query = {};
    if (type) query.type = type;
    if (difficulty) query.difficulty = difficulty;
    if (featured) query.featured = featured === "true";

    const challenges = await Challenge.find({
      ...query,
      isActive: true,
      startDate: { $lte: new Date() },
      endDate: { $gte: new Date() },
    })
      .populate(
        "participants.user",
        "username profile.firstName profile.lastName"
      )
      .sort({ featured: -1, startDate: 1 });

    res.json({
      success: true,
      data: challenges,
    });
  } catch (error) {
    console.error("Error fetching challenges:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "FETCH_CHALLENGES_FAILED",
        message: "Failed to fetch challenges",
      },
    });
  }
});

// @route   POST /api/challenges/:challengeId/join
// @desc    Join a challenge
router.post("/:challengeId/join", async (req, res) => {
  try {
    const { challengeId } = req.params;
    const { userId } = req.body;

    // Validate user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: {
          code: "USER_NOT_FOUND",
          message: "User not found",
        },
      });
    }

    // Validate challenge
    const challenge = await Challenge.findById(challengeId);
    if (!challenge) {
      return res.status(404).json({
        success: false,
        error: {
          code: "CHALLENGE_NOT_FOUND",
          message: "Challenge not found",
        },
      });
    }

    // Check if challenge is active
    const now = new Date();
    if (challenge.startDate > now || challenge.endDate < now) {
      return res.status(400).json({
        success: false,
        error: {
          code: "CHALLENGE_NOT_ACTIVE",
          message: "Challenge is not currently active",
        },
      });
    }

    // Check if user already joined
    const existingParticipant = challenge.participants.find(
      (p) => p.user.toString() === userId
    );

    if (existingParticipant) {
      return res.status(400).json({
        success: false,
        error: {
          code: "ALREADY_JOINED",
          message: "User has already joined this challenge",
        },
      });
    }

    // Add user to challenge
    challenge.participants.push({
      user: userId,
      status: "joined",
    });

    await challenge.save();

    // Update user's challenges
    user.challenges.push({
      challengeId: challengeId,
      status: "in_progress",
    });
    await user.save();

    // Log activity
    await UserActivity.create({
      user: userId,
      action: "challenge_joined",
      details: {
        challengeId,
        challengeTitle: challenge.title,
      },
    });

    res.json({
      success: true,
      data: {
        message: "Successfully joined challenge",
        challenge: challenge,
      },
    });
  } catch (error) {
    console.error("Error joining challenge:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "JOIN_CHALLENGE_FAILED",
        message: "Failed to join challenge",
      },
    });
  }
});

// @route   GET /api/challenges/user/:userId
// @desc    Get user's challenges
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).populate({
      path: "challenges.challengeId",
      model: "Challenge",
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: {
          code: "USER_NOT_FOUND",
          message: "User not found",
        },
      });
    }

    res.json({
      success: true,
      data: user.challenges,
    });
  } catch (error) {
    console.error("Error fetching user challenges:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "FETCH_USER_CHALLENGES_FAILED",
        message: "Failed to fetch user challenges",
      },
    });
  }
});

module.exports = router;
