const mongoose = require("mongoose");

const badgeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Badge name is required"],
      unique: true,
      trim: true,
      maxlength: [50, "Badge name cannot exceed 50 characters"],
    },
    description: {
      type: String,
      required: [true, "Badge description is required"],
      maxlength: [200, "Badge description cannot exceed 200 characters"],
    },
    icon: {
      type: String,
      required: [true, "Badge icon is required"],
      maxlength: [10, "Badge icon cannot exceed 10 characters"],
    },
    rarity: {
      type: String,
      required: [true, "Badge rarity is required"],
      enum: {
        values: ["common", "rare", "epic", "legendary"],
        message: "Rarity must be one of: common, rare, epic, legendary",
      },
    },
    requirement: {
      type: String,
      required: [true, "Badge requirement type is required"],
      enum: {
        values: [
          "likes",
          "builds",
          "challenges_won",
          "challenges_participated",
          "speed_builds",
          "mountain_builds",
          "urban_builds",
          "electric_builds",
          "vintage_builds",
          "first_build",
          "first_like",
          "first_challenge",
        ],
        message: "Invalid requirement type",
      },
    },
    requiredValue: {
      type: Number,
      required: [true, "Required value is required"],
      min: [1, "Required value must be at least 1"],
    },
    points: {
      type: Number,
      default: function () {
        // Award points based on rarity
        const rarityPoints = {
          common: 10,
          rare: 25,
          epic: 50,
          legendary: 100,
        };
        return rarityPoints[this.rarity] || 10;
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    category: {
      type: String,
      enum: ["achievement", "milestone", "special", "seasonal"],
      default: "achievement",
    },
    imageUrl: {
      type: String,
      default: null,
    },
    unlockMessage: {
      type: String,
      maxlength: [100, "Unlock message cannot exceed 100 characters"],
      default: function () {
        return `Congratulations! You've earned the ${this.name} badge!`;
      },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for earned count
badgeSchema.virtual("earnedCount", {
  ref: "User",
  localField: "_id",
  foreignField: "badges.badgeId",
  count: true,
});

// Index for efficient queries
badgeSchema.index({ rarity: 1 });
badgeSchema.index({ requirement: 1 });
badgeSchema.index({ isActive: 1 });
badgeSchema.index({ category: 1 });

// Static method to check if user qualifies for badges
badgeSchema.statics.checkUserQualification = async function (user) {
  const badges = await this.find({ isActive: true });
  const qualifiedBadges = [];
  const userBadgeIds = user.badges.map((b) => b.badgeId.toString());

  for (const badge of badges) {
    // Skip if user already has this badge
    if (userBadgeIds.includes(badge._id.toString())) {
      continue;
    }

    let qualifies = false;

    switch (badge.requirement) {
      case "likes":
        qualifies = user.stats.totalLikes >= badge.requiredValue;
        break;
      case "builds":
        qualifies = user.stats.buildsCount >= badge.requiredValue;
        break;
      case "challenges_won":
        qualifies = user.stats.challengesWon >= badge.requiredValue;
        break;
      case "challenges_participated":
        qualifies = user.stats.challengesParticipated >= badge.requiredValue;
        break;
      case "speed_builds":
        qualifies = user.stats.speedBuilds >= badge.requiredValue;
        break;
      case "mountain_builds":
        qualifies = user.stats.mountainBuilds >= badge.requiredValue;
        break;
      case "urban_builds":
        qualifies = user.stats.urbanBuilds >= badge.requiredValue;
        break;
      case "electric_builds":
        qualifies = user.stats.electricBuilds >= badge.requiredValue;
        break;
      case "vintage_builds":
        qualifies = user.stats.vintageBuilds >= badge.requiredValue;
        break;
      case "first_build":
        qualifies = user.stats.buildsCount >= 1;
        break;
      case "first_like":
        qualifies = user.stats.totalLikes >= 1;
        break;
      case "first_challenge":
        qualifies = user.stats.challengesParticipated >= 1;
        break;
    }

    if (qualifies) {
      qualifiedBadges.push(badge);
    }
  }

  return qualifiedBadges;
};

// Static method to get badge progress for user
badgeSchema.statics.getUserProgress = async function (user) {
  const badges = await this.find({ isActive: true });
  const userBadgeIds = user.badges.map((b) => b.badgeId.toString());

  return badges.map((badge) => {
    const earned = userBadgeIds.includes(badge._id.toString());
    let progress = 0;

    if (!earned) {
      switch (badge.requirement) {
        case "likes":
          progress = Math.min(user.stats.totalLikes, badge.requiredValue);
          break;
        case "builds":
          progress = Math.min(user.stats.buildsCount, badge.requiredValue);
          break;
        case "challenges_won":
          progress = Math.min(user.stats.challengesWon, badge.requiredValue);
          break;
        case "challenges_participated":
          progress = Math.min(
            user.stats.challengesParticipated,
            badge.requiredValue
          );
          break;
        case "speed_builds":
          progress = Math.min(user.stats.speedBuilds, badge.requiredValue);
          break;
        case "mountain_builds":
          progress = Math.min(user.stats.mountainBuilds, badge.requiredValue);
          break;
        case "urban_builds":
          progress = Math.min(user.stats.urbanBuilds, badge.requiredValue);
          break;
        case "electric_builds":
          progress = Math.min(user.stats.electricBuilds, badge.requiredValue);
          break;
        case "vintage_builds":
          progress = Math.min(user.stats.vintageBuilds, badge.requiredValue);
          break;
        default:
          progress = earned ? badge.requiredValue : 0;
      }
    } else {
      progress = badge.requiredValue;
    }

    return {
      badge: badge.toObject(),
      earned,
      progress,
      maxProgress: badge.requiredValue,
      progressPercentage: Math.round((progress / badge.requiredValue) * 100),
    };
  });
};

module.exports = mongoose.model("Badge", badgeSchema);
