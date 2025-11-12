import { Schema, model } from "mongoose";
import { hash, compare } from "bcryptjs";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      minlength: [3, "Username must be at least 3 characters"],
      maxlength: [30, "Username cannot exceed 30 characters"],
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
    },
    profile: {
      firstName: String,
      lastName: String,
      avatar: String,
      bio: String,
      location: String,
      phone: String,
    },
    subscription: {
      type: {
        type: String,
        enum: ["free", "basic", "pro"],
        default: "free",
      },
      startDate: Date,
      endDate: Date,
      isActive: {
        type: Boolean,
        default: false,
      },
    },
    builds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Build",
      },
    ],
    favorites: [
      {
        type: Schema.Types.ObjectId,
        ref: "Part",
      },
    ],
    challenges: [
      {
        challengeId: {
          type: Schema.Types.ObjectId,
          ref: "Challenge",
        },
        status: {
          type: String,
          enum: ["not_started", "in_progress", "completed"],
          default: "not_started",
        },
        completedAt: Date,
        score: Number,
      },
    ],
    preferences: {
      theme: {
        type: String,
        enum: ["light", "dark", "auto"],
        default: "auto",
      },
      notifications: {
        email: {
          type: Boolean,
          default: true,
        },
        push: {
          type: Boolean,
          default: true,
        },
      },
      privacy: {
        profileVisible: {
          type: Boolean,
          default: true,
        },
        buildsVisible: {
          type: Boolean,
          default: true,
        },
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: Date,
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await compare(candidatePassword, this.password);
};

// Get user's active subscription
userSchema.methods.getActiveSubscription = function () {
  if (this.subscription.isActive && this.subscription.endDate > new Date()) {
    return this.subscription;
  }
  return null;
};

export default model("User", userSchema);
