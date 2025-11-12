const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Challenge name is required"],
      trim: true,
      maxlength: [100, "Challenge name cannot exceed 100 characters"],
    },
    theme: {
      type: String,
      required: [true, "Challenge theme is required"],
      trim: true,
      maxlength: [50, "Theme cannot exceed 50 characters"],
    },
    description: {
      type: String,
      required: [true, "Challenge description is required"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    rules: {
      type: String,
      required: [true, "Challenge rules are required"],
      maxlength: [2000, "Rules cannot exceed 2000 characters"],
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
      validate: {
        validator: function (value) {
          return value > this.startDate;
        },
        message: "End date must be after start date",
      },
    },
    registrationDeadline: {
      type: Date,
      required: [true, "Registration deadline is required"],
      validate: {
        validator: function (value) {
          return value <= this.endDate;
        },
        message: "Registration deadline must be before or equal to end date",
      },
    },
    status: {
      type: String,
      enum: {
        values: [
          "draft",
          "upcoming",
          "registration-open",
          "active",
          "judging",
          "completed",
          "cancelled",
        ],
        message: "Invalid challenge status",
      },
      default: "draft",
    },
    category: {
      type: String,
      required: [true, "Challenge category is required"],
      enum: {
        values: [
          "speed",
          "mountain",
          "urban",
          "electric",
          "vintage",
          "custom",
          "racing",
          "touring",
          "general",
        ],
        message: "Invalid challenge category",
      },
    },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced", "expert"],
      default: "intermediate",
    },
    maxParticipants: {
      type: Number,
      min: [1, "Maximum participants must be at least 1"],
      default: null, // null means unlimited
    },
    entryFee: {
      type: Number,
      min: 0,
      default: 0,
    },
    rewards: {
      first: {
        points: {
          type: Number,
          default: 1000,
        },
        badge: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Badge",
        },
        description: {
          type: String,
          default: "Winner Badge + 1000 Points",
        },
        prize: String, // Additional prize description
      },
      second: {
        points: {
          type: Number,
          default: 500,
        },
        badge: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Badge",
        },
        description: {
          type: String,
          default: "Runner-up Badge + 500 Points",
        },
        prize: String,
      },
      third: {
        points: {
          type: Number,
          default: 250,
        },
        badge: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Badge",
        },
        description: {
          type: String,
          default: "Third Place Badge + 250 Points",
        },
        prize: String,
      },
      participation: {
        points: {
          type: Number,
          default: 50,
        },
        badge: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Badge",
        },
        description: {
          type: String,
          default: "Participation Badge + 50 Points",
        },
      },
    },
    participants: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        registeredAt: {
          type: Date,
          default: Date.now,
        },
        status: {
          type: String,
          enum: ["registered", "submitted", "disqualified", "withdrawn"],
          default: "registered",
        },
      },
    ],
    submissions: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        buildId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Build",
          required: true,
        },
        submittedAt: {
          type: Date,
          default: Date.now,
        },
        score: {
          type: Number,
          min: 0,
          max: 100,
          default: null,
        },
        judgeComments: String,
        isValid: {
          type: Boolean,
          default: true,
        },
      },
    ],
    judges: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        role: {
          type: String,
          enum: ["head-judge", "judge", "community-judge"],
          default: "judge",
        },
        assignedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    criteria: [
      {
        name: {
          type: String,
          required: true,
        },
        description: String,
        weight: {
          type: Number,
          min: 0,
          max: 100,
          default: 25,
        },
      },
    ],
    winner: {
      first: {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        buildId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Build",
        },
        score: Number,
      },
      second: {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        buildId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Build",
        },
        score: Number,
      },
      third: {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        buildId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Build",
        },
        score: Number,
      },
    },
    imageUrl: String,
    bannerUrl: String,
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for participant count
challengeSchema.virtual("participantCount").get(function () {
  return this.participants.filter((p) => p.status !== "withdrawn").length;
});

// Virtual for submission count
challengeSchema.virtual("submissionCount").get(function () {
  return this.submissions.filter((s) => s.isValid).length;
});

// Virtual for days remaining
challengeSchema.virtual("daysRemaining").get(function () {
  const now = new Date();
  const end = new Date(this.endDate);
  const diffTime = end - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays);
});

// Indexes
challengeSchema.index({ status: 1 });
challengeSchema.index({ category: 1 });
challengeSchema.index({ startDate: 1, endDate: 1 });
challengeSchema.index({ createdBy: 1 });
challengeSchema.index({ isFeatured: 1 });

// Method to register participant
challengeSchema.methods.registerParticipant = function (userId) {
  // Check if already registered
  const existingParticipant = this.participants.find(
    (p) => p.userId.toString() === userId.toString() && p.status !== "withdrawn"
  );

  if (existingParticipant) {
    throw new Error("User is already registered for this challenge");
  }

  // Check if registration is still open
  if (new Date() > this.registrationDeadline) {
    throw new Error("Registration deadline has passed");
  }

  // Check participant limit
  if (this.maxParticipants && this.participantCount >= this.maxParticipants) {
    throw new Error("Challenge is full");
  }

  this.participants.push({ userId });
  return this.save();
};

// Method to submit build
challengeSchema.methods.submitBuild = function (userId, buildId) {
  // Check if user is registered
  const participant = this.participants.find(
    (p) =>
      p.userId.toString() === userId.toString() && p.status === "registered"
  );

  if (!participant) {
    throw new Error("User is not registered for this challenge");
  }

  // Check if challenge is active
  if (this.status !== "active") {
    throw new Error("Challenge is not accepting submissions");
  }

  // Check if already submitted
  const existingSubmission = this.submissions.find(
    (s) => s.userId.toString() === userId.toString() && s.isValid
  );

  if (existingSubmission) {
    // Update existing submission
    existingSubmission.buildId = buildId;
    existingSubmission.submittedAt = new Date();
  } else {
    // Create new submission
    this.submissions.push({ userId, buildId });
  }

  // Update participant status
  participant.status = "submitted";

  return this.save();
};

// Static method to get active challenges
challengeSchema.statics.getActive = function () {
  return this.find({
    status: { $in: ["registration-open", "active"] },
    isActive: true,
  })
    .sort({ startDate: 1 })
    .select("-__v")
    .lean();
};

// Static method to get upcoming challenges
challengeSchema.statics.getUpcoming = function () {
  return this.find({
    status: "upcoming",
    isActive: true,
    startDate: { $gt: new Date() },
  })
    .sort({ startDate: 1 })
    .select("-__v")
    .lean();
};

// Static method to get completed challenges
challengeSchema.statics.getCompleted = function (limit = 10) {
  return this.find({
    status: "completed",
    isActive: true,
  })
    .sort({ endDate: -1 })
    .limit(limit)
    .populate("createdBy", "username")
    .populate(
      "winner.first.userId winner.second.userId winner.third.userId",
      "username avatar"
    )
    .populate(
      "winner.first.buildId winner.second.buildId winner.third.buildId",
      "title imageUrl"
    );
};

module.exports = mongoose.model("Challenge", challengeSchema);
