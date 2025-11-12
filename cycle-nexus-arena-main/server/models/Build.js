const mongoose = require("mongoose");

const buildSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Build title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Build description is required"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
    },
    additionalImages: [
      {
        type: String,
      },
    ],
    likes: {
      type: Number,
      default: 0,
      min: 0,
    },
    likedBy: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        likedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    views: {
      type: Number,
      default: 0,
      min: 0,
    },
    viewedBy: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        viewedAt: {
          type: Date,
          default: Date.now,
        },
        ipAddress: String,
      },
    ],
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
        maxlength: [20, "Tag cannot exceed 20 characters"],
      },
    ],
    category: {
      type: String,
      required: [true, "Build category is required"],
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
        ],
        message: "Invalid build category",
      },
    },
    components: {
      frame: {
        name: {
          type: String,
          required: [true, "Frame name is required"],
        },
        brand: String,
        material: {
          type: String,
          enum: ["aluminum", "carbon", "steel", "titanium", "other"],
        },
        size: String,
        color: String,
      },
      wheels: {
        name: {
          type: String,
          required: [true, "Wheels name is required"],
        },
        brand: String,
        size: String,
        type: {
          type: String,
          enum: ["road", "mountain", "hybrid", "bmx", "other"],
        },
      },
      drivetrain: {
        name: {
          type: String,
          required: [true, "Drivetrain name is required"],
        },
        brand: String,
        speeds: Number,
        type: {
          type: String,
          enum: ["mechanical", "electronic", "single-speed", "fixed-gear"],
        },
      },
      brakes: {
        name: {
          type: String,
          required: [true, "Brakes name is required"],
        },
        brand: String,
        type: {
          type: String,
          enum: ["rim", "disc-mechanical", "disc-hydraulic", "coaster"],
        },
      },
      accessories: [
        {
          name: String,
          brand: String,
          category: {
            type: String,
            enum: [
              "lights",
              "computer",
              "bottle-cage",
              "pump",
              "lock",
              "bell",
              "other",
            ],
          },
        },
      ],
    },
    specifications: {
      weight: {
        type: Number,
        min: 0,
      },
      price: {
        type: Number,
        min: 0,
      },
      difficulty: {
        type: String,
        enum: ["beginner", "intermediate", "advanced", "expert"],
        default: "intermediate",
      },
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    challengeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Challenge",
      default: null,
    },
    buildData: {
      // Store the actual build configuration data
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    comments: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        text: {
          type: String,
          required: true,
          maxlength: [500, "Comment cannot exceed 500 characters"],
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
        isActive: {
          type: Boolean,
          default: true,
        },
      },
    ],
    reports: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        reason: {
          type: String,
          required: true,
          enum: ["inappropriate", "spam", "copyright", "other"],
        },
        description: String,
        reportedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for like count
buildSchema.virtual("likeCount").get(function () {
  return this.likedBy.length;
});

// Virtual for comment count
buildSchema.virtual("commentCount").get(function () {
  return this.comments.filter((comment) => comment.isActive).length;
});

// Indexes for efficient queries
buildSchema.index({ userId: 1 });
buildSchema.index({ category: 1 });
buildSchema.index({ likes: -1 });
buildSchema.index({ views: -1 });
buildSchema.index({ createdAt: -1 });
buildSchema.index({ isPublic: 1, isActive: 1 });
buildSchema.index({ tags: 1 });
buildSchema.index({ isFeatured: 1 });

// Text index for search
buildSchema.index({
  title: "text",
  description: "text",
  tags: "text",
});

// Method to add like
buildSchema.methods.addLike = function (userId) {
  const existingLike = this.likedBy.find(
    (like) => like.userId.toString() === userId.toString()
  );

  if (!existingLike) {
    this.likedBy.push({ userId });
    this.likes = this.likedBy.length;
    return this.save();
  }

  return Promise.resolve(this);
};

// Method to remove like
buildSchema.methods.removeLike = function (userId) {
  this.likedBy = this.likedBy.filter(
    (like) => like.userId.toString() !== userId.toString()
  );
  this.likes = this.likedBy.length;
  return this.save();
};

// Method to add view
buildSchema.methods.addView = function (userId = null, ipAddress = null) {
  // Only count unique views per user/IP
  const existingView = userId
    ? this.viewedBy.find(
        (view) => view.userId && view.userId.toString() === userId.toString()
      )
    : this.viewedBy.find((view) => view.ipAddress === ipAddress);

  if (!existingView) {
    this.viewedBy.push({ userId, ipAddress });
    this.views = this.viewedBy.length;
    return this.save();
  }

  return Promise.resolve(this);
};

// Method to add comment
buildSchema.methods.addComment = function (userId, text) {
  this.comments.push({ userId, text });
  return this.save();
};

// Static method to get trending builds
buildSchema.statics.getTrending = function (limit = 10, timeframe = 7) {
  const dateThreshold = new Date();
  dateThreshold.setDate(dateThreshold.getDate() - timeframe);

  return this.find({
    isPublic: true,
    isActive: true,
    createdAt: { $gte: dateThreshold },
  })
    .sort({ likes: -1, views: -1 })
    .limit(limit)
    .populate("userId", "username avatar region")
    .populate("challengeId", "name theme");
};

// Static method to get popular builds
buildSchema.statics.getPopular = function (limit = 10) {
  return this.find({
    isPublic: true,
    isActive: true,
  })
    .sort({ likes: -1, views: -1 })
    .limit(limit)
    .populate("userId", "username avatar region")
    .populate("challengeId", "name theme");
};

// Static method to search builds
buildSchema.statics.searchBuilds = function (query, filters = {}) {
  const searchQuery = {
    isPublic: true,
    isActive: true,
    ...filters,
  };

  if (query) {
    searchQuery.$text = { $search: query };
  }

  return this.find(searchQuery)
    .sort(query ? { score: { $meta: "textScore" } } : { createdAt: -1 })
    .populate("userId", "username avatar region");
};

module.exports = mongoose.model("Build", buildSchema);
