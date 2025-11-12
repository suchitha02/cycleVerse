const mongoose = require("mongoose");

const userActivitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    action: {
      type: String,
      enum: [
        "register",
        "login",
        "logout",
        "build_created",
        "build_updated",
        "build_deleted",
        "part_added",
        "part_removed",
        "challenge_joined",
        "challenge_completed",
        "subscription_purchased",
        "forum_post_created",
        "event_joined",
        "gallery_item_uploaded",
        "page_view",
        "feature_used",
      ],
      required: true,
    },
    details: {
      page: String,
      feature: String,
      buildId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Build",
      },
      partId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Part",
      },
      challengeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Challenge",
      },
      duration: Number, // in seconds
      metadata: mongoose.Schema.Types.Mixed,
    },
    sessionId: String,
    ipAddress: String,
    userAgent: String,
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // We're using custom timestamp
  }
);

const buildAnalyticsSchema = new mongoose.Schema(
  {
    build: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Build",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    metrics: {
      timeSpent: {
        type: Number,
        default: 0, // in seconds
      },
      partsAdded: {
        type: Number,
        default: 0,
      },
      partsRemoved: {
        type: Number,
        default: 0,
      },
      saves: {
        type: Number,
        default: 0,
      },
      shares: {
        type: Number,
        default: 0,
      },
      views: {
        type: Number,
        default: 0,
      },
      likes: {
        type: Number,
        default: 0,
      },
    },
    performance: {
      loadTime: Number, // in milliseconds
      renderTime: Number,
      interactionLatency: Number,
    },
    partUsage: [
      {
        part: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Part",
        },
        category: String,
        addedAt: Date,
        removedAt: Date,
        duration: Number, // how long the part was in the build
      },
    ],
    lastActivity: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const systemAnalyticsSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      unique: true,
    },
    metrics: {
      activeUsers: {
        type: Number,
        default: 0,
      },
      newUsers: {
        type: Number,
        default: 0,
      },
      totalBuilds: {
        type: Number,
        default: 0,
      },
      newBuilds: {
        type: Number,
        default: 0,
      },
      completedChallenges: {
        type: Number,
        default: 0,
      },
      subscriptionPurchases: {
        type: Number,
        default: 0,
      },
      forumPosts: {
        type: Number,
        default: 0,
      },
      eventParticipants: {
        type: Number,
        default: 0,
      },
    },
    performance: {
      averageLoadTime: Number,
      averageRenderTime: Number,
      errorRate: Number,
      uptime: Number, // percentage
    },
    popularFeatures: [
      {
        feature: String,
        usage: Number,
      },
    ],
    popularParts: [
      {
        part: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Part",
        },
        usage: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
userActivitySchema.index({ user: 1, timestamp: -1 });
userActivitySchema.index({ action: 1, timestamp: -1 });
userActivitySchema.index({ sessionId: 1 });

buildAnalyticsSchema.index({ build: 1 });
buildAnalyticsSchema.index({ user: 1, lastActivity: -1 });

systemAnalyticsSchema.index({ date: -1 });

const UserActivity = mongoose.model("UserActivity", userActivitySchema);
const BuildAnalytics = mongoose.model("BuildAnalytics", buildAnalyticsSchema);
const SystemAnalytics = mongoose.model(
  "SystemAnalytics",
  systemAnalyticsSchema
);

module.exports = { UserActivity, BuildAnalytics, SystemAnalytics };
