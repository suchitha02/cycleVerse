const mongoose = require("mongoose");

const forumPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Post title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    content: {
      type: String,
      required: [true, "Post content is required"],
      maxlength: [5000, "Content cannot exceed 5000 characters"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: String,
      enum: ["general", "builds", "tips", "events", "marketplace", "support"],
      required: true,
    },
    tags: [String],
    images: [String],
    attachedBuild: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Build",
    },
    likes: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    replies: [
      {
        author: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        content: {
          type: String,
          required: true,
          maxlength: [2000, "Reply cannot exceed 2000 characters"],
        },
        likes: [
          {
            user: {
              type: mongoose.Schema.Types.ObjectId,
              ref: "User",
            },
            createdAt: {
              type: Date,
              default: Date.now,
            },
          },
        ],
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    isPinned: {
      type: Boolean,
      default: false,
    },
    isLocked: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Event description is required"],
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["race", "meetup", "workshop", "competition", "exhibition"],
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ["virtual", "physical"],
        required: true,
      },
      address: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
      virtualLink: String,
    },
    dateTime: {
      start: {
        type: Date,
        required: true,
      },
      end: {
        type: Date,
        required: true,
      },
    },
    capacity: {
      type: Number,
      min: [1, "Capacity must be at least 1"],
    },
    participants: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        registeredAt: {
          type: Date,
          default: Date.now,
        },
        status: {
          type: String,
          enum: ["registered", "attended", "cancelled"],
          default: "registered",
        },
      },
    ],
    requirements: {
      minLevel: {
        type: String,
        enum: ["beginner", "intermediate", "advanced"],
        default: "beginner",
      },
      equipment: [String],
    },
    prizes: [
      {
        position: Number,
        description: String,
        value: Number,
      },
    ],
    images: [String],
    isPublic: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ["upcoming", "ongoing", "completed", "cancelled"],
      default: "upcoming",
    },
  },
  {
    timestamps: true,
  }
);

const galleryItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Gallery item title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["build", "photo", "video", "tutorial"],
      required: true,
    },
    content: {
      images: [String],
      videoUrl: String,
      build: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Build",
      },
    },
    tags: [String],
    likes: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    comments: [
      {
        author: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        content: {
          type: String,
          required: true,
          maxlength: [500, "Comment cannot exceed 500 characters"],
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    featured: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
forumPostSchema.index({ category: 1, createdAt: -1 });
forumPostSchema.index({ author: 1 });
forumPostSchema.index({ isPinned: -1, createdAt: -1 });

eventSchema.index({ "dateTime.start": 1, status: 1 });
eventSchema.index({ type: 1, "location.type": 1 });
eventSchema.index({ organizer: 1 });

galleryItemSchema.index({ type: 1, featured: -1, createdAt: -1 });
galleryItemSchema.index({ author: 1 });
galleryItemSchema.index({ tags: 1 });

const ForumPost = mongoose.model("ForumPost", forumPostSchema);
const Event = mongoose.model("Event", eventSchema);
const GalleryItem = mongoose.model("GalleryItem", galleryItemSchema);

module.exports = { ForumPost, Event, GalleryItem };
