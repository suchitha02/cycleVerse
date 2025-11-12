const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [30, "Username cannot exceed 30 characters"],
      match: [
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers, and underscores",
      ],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // Don't include password in queries by default
    },
    avatar: {
      type: String,
      default: null,
    },
    region: {
      type: String,
      required: [true, "Region is required"],
      enum: [
        "North America",
        "Europe",
        "Asia",
        "South America",
        "Africa",
        "Oceania",
      ],
    },
    bio: {
      type: String,
      maxlength: [500, "Bio cannot exceed 500 characters"],
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    stats: {
      totalLikes: {
        type: Number,
        default: 0,
        min: 0,
      },
      buildsCount: {
        type: Number,
        default: 0,
        min: 0,
      },
      challengesWon: {
        type: Number,
        default: 0,
        min: 0,
      },
      challengesParticipated: {
        type: Number,
        default: 0,
        min: 0,
      },
      speedBuilds: {
        type: Number,
        default: 0,
        min: 0,
      },
      mountainBuilds: {
        type: Number,
        default: 0,
        min: 0,
      },
      urbanBuilds: {
        type: Number,
        default: 0,
        min: 0,
      },
      electricBuilds: {
        type: Number,
        default: 0,
        min: 0,
      },
      vintageBuilds: {
        type: Number,
        default: 0,
        min: 0,
      },
    },
    badges: [
      {
        badgeId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Badge",
          required: true,
        },
        earnedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    preferences: {
      emailNotifications: {
        type: Boolean,
        default: true,
      },
      profileVisibility: {
        type: String,
        enum: ["public", "friends", "private"],
        default: "public",
      },
      showStats: {
        type: Boolean,
        default: true,
      },
    },
    lastActive: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for badge count
userSchema.virtual("badgeCount").get(function () {
  return this.badges.length;
});

// Virtual for total score (for leaderboard)
userSchema.virtual("totalScore").get(function () {
  return (
    this.stats.totalLikes +
    this.stats.challengesWon * 100 +
    this.badges.length * 50
  );
});

// Index for leaderboard queries
userSchema.index({ "stats.totalLikes": -1 });
userSchema.index({ "stats.buildsCount": -1 });
userSchema.index({ username: 1 });
userSchema.index({ email: 1 });

// Pre-save middleware to hash password
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to update stats
userSchema.methods.updateStats = function (statType, increment = 1) {
  if (this.stats[statType] !== undefined) {
    this.stats[statType] += increment;
  }
  return this.save();
};

// Method to add badge
userSchema.methods.addBadge = function (badgeId) {
  const existingBadge = this.badges.find(
    (b) => b.badgeId.toString() === badgeId.toString()
  );
  if (!existingBadge) {
    this.badges.push({ badgeId });
    return this.save();
  }
  return Promise.resolve(this);
};

// Static method to get leaderboard
userSchema.statics.getLeaderboard = function (
  limit = 10,
  sortBy = "totalLikes"
) {
  const sortField = `stats.${sortBy}`;
  return this.find({ isActive: true })
    .sort({ [sortField]: -1 })
    .limit(limit)
    .populate("badges.badgeId", "name icon rarity")
    .select("-password -email");
};

module.exports = mongoose.model("User", userSchema);
