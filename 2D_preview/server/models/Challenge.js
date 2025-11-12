const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Challenge title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Challenge description is required"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    type: {
      type: String,
      enum: ["build", "race", "endurance", "skill", "community"],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced", "expert"],
      required: true,
    },
    requirements: {
      minParts: Number,
      maxParts: Number,
      requiredCategories: [String],
      timeLimit: Number, // in minutes
      targetDistance: Number, // in km
      targetSpeed: Number, // in km/h
    },
    rewards: {
      points: {
        type: Number,
        default: 0,
      },
      badges: [String],
      unlockParts: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Part",
        },
      ],
    },
    participants: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        joinedAt: {
          type: Date,
          default: Date.now,
        },
        status: {
          type: String,
          enum: ["joined", "in_progress", "completed", "abandoned"],
          default: "joined",
        },
        score: Number,
        completedAt: Date,
        build: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Build",
        },
      },
    ],
    leaderboard: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        score: Number,
        completedAt: Date,
        rank: Number,
      },
    ],
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
challengeSchema.index({ type: 1, difficulty: 1 });
challengeSchema.index({ startDate: 1, endDate: 1 });
challengeSchema.index({ isActive: 1, featured: 1 });

// Get active challenges
challengeSchema.statics.getActiveChallenges = function () {
  const now = new Date();
  return this.find({
    isActive: true,
    startDate: { $lte: now },
    endDate: { $gte: now },
  }).sort({ featured: -1, startDate: 1 });
};

// Join challenge method
challengeSchema.methods.joinChallenge = function (userId) {
  const existingParticipant = this.participants.find(
    (p) => p.user.toString() === userId.toString()
  );

  if (!existingParticipant) {
    this.participants.push({ user: userId });
    return this.save();
  }
  return this;
};

module.exports = mongoose.model("Challenge", challengeSchema);
