const express = require("express");
const Challenge = require("../models/Challenge");
const User = require("../models/User");
const Build = require("../models/Build");
const { auth } = require("../middleware/auth");
const { validateChallenge } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/challenges
// @desc    Get challenges with filtering
// @access  Public
router.get("/", async (req, res) => {
  try {
    const { status = "all", category, limit = 10, page = 1 } = req.query;

    let filter = { isActive: true };

    if (status !== "all") {
      if (status === "active") {
        filter.status = { $in: ["registration-open", "active"] };
      } else {
        filter.status = status;
      }
    }

    if (category && category !== "all") {
      filter.category = category;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const challenges = await Challenge.find(filter)
      .sort({ startDate: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select("-__v")
      .lean();

    const total = await Challenge.countDocuments(filter);

    res.json({
      success: true,
      data: {
        challenges,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / parseInt(limit)),
          total,
          hasNext: skip + challenges.length < total,
          hasPrev: parseInt(page) > 1,
        },
      },
    });
  } catch (error) {
    console.error("Get challenges error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_CHALLENGES_FAILED",
        message: "Failed to get challenges",
      },
    });
  }
});

// @route   GET /api/challenges/active
// @desc    Get active challenges
// @access  Public
router.get("/active", async (req, res) => {
  try {
    const challenges = await Challenge.getActive();

    res.json({
      success: true,
      data: { challenges },
    });
  } catch (error) {
    console.error("Get active challenges error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_ACTIVE_CHALLENGES_FAILED",
        message: "Failed to get active challenges",
      },
    });
  }
});

// @route   GET /api/challenges/upcoming
// @desc    Get upcoming challenges
// @access  Public
router.get("/upcoming", async (req, res) => {
  try {
    const challenges = await Challenge.getUpcoming();

    res.json({
      success: true,
      data: { challenges },
    });
  } catch (error) {
    console.error("Get upcoming challenges error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GET_UPCOMING_CHALLENGES_FAILED",
        message: "Failed to get upcoming challenges",
      },
    });
  }
});

// @route   POST /api/challenges/:id/register
// @desc    Register for a challenge
// @access  Private
router.post("/:id/register", auth, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({
        success: false,
        error: {
          code: "CHALLENGE_NOT_FOUND",
          message: "Challenge not found",
        },
      });
    }

    await challenge.registerParticipant(req.user.userId);

    // Update user stats
    const user = await User.findById(req.user.userId);
    await user.updateStats("challengesParticipated");

    res.json({
      success: true,
      message: "Successfully registered for challenge",
      data: {
        challengeId: challenge._id,
        participantCount: challenge.participantCount,
      },
    });
  } catch (error) {
    if (
      error.message.includes("already registered") ||
      error.message.includes("deadline has passed") ||
      error.message.includes("Challenge is full")
    ) {
      return res.status(400).json({
        success: false,
        error: {
          code: "REGISTRATION_ERROR",
          message: error.message,
        },
      });
    }

    console.error("Register for challenge error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "REGISTRATION_FAILED",
        message: "Failed to register for challenge",
      },
    });
  }
});

// @route   POST /api/challenges/:id/submit
// @desc    Submit build for challenge
// @access  Private
router.post("/:id/submit", auth, async (req, res) => {
  try {
    const { buildId } = req.body;

    if (!buildId) {
      return res.status(400).json({
        success: false,
        error: {
          code: "BUILD_ID_REQUIRED",
          message: "Build ID is required",
        },
      });
    }

    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({
        success: false,
        error: {
          code: "CHALLENGE_NOT_FOUND",
          message: "Challenge not found",
        },
      });
    }

    // Verify build exists and belongs to user
    const build = await Build.findOne({
      _id: buildId,
      userId: req.user.userId,
      isActive: true,
    });

    if (!build) {
      return res.status(404).json({
        success: false,
        error: {
          code: "BUILD_NOT_FOUND",
          message: "Build not found or does not belong to you",
        },
      });
    }

    await challenge.submitBuild(req.user.userId, buildId);

    res.json({
      success: true,
      message: "Build submitted successfully",
      data: {
        challengeId: challenge._id,
        buildId: build._id,
        submissionCount: challenge.submissionCount,
      },
    });
  } catch (error) {
    if (
      error.message.includes("not registered") ||
      error.message.includes("not accepting submissions") ||
      error.message.includes("already submitted")
    ) {
      return res.status(400).json({
        success: false,
        error: {
          code: "SUBMISSION_ERROR",
          message: error.message,
        },
      });
    }

    console.error("Submit build error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "SUBMISSION_FAILED",
        message: "Failed to submit build",
      },
    });
  }
});

module.exports = router;
