const mongoose = require("mongoose");

const subscriptionPlanSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Plan name is required"],
      unique: true,
      trim: true,
    },
    displayName: {
      type: String,
      required: [true, "Display name is required"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    price: {
      monthly: {
        type: Number,
        required: true,
        min: [0, "Price cannot be negative"],
      },
      yearly: {
        type: Number,
        required: true,
        min: [0, "Price cannot be negative"],
      },
    },
    features: [
      {
        name: String,
        description: String,
        included: {
          type: Boolean,
          default: true,
        },
      },
    ],
    limits: {
      maxBuilds: {
        type: Number,
        default: -1, // -1 means unlimited
      },
      maxParts: {
        type: Number,
        default: -1,
      },
      maxChallenges: {
        type: Number,
        default: -1,
      },
      storageGB: {
        type: Number,
        default: 1,
      },
    },
    benefits: {
      prioritySupport: {
        type: Boolean,
        default: false,
      },
      earlyAccess: {
        type: Boolean,
        default: false,
      },
      customization: {
        type: Boolean,
        default: false,
      },
      analytics: {
        type: Boolean,
        default: false,
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const userSubscriptionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    plan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubscriptionPlan",
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "cancelled", "expired", "pending"],
      default: "pending",
    },
    billingCycle: {
      type: String,
      enum: ["monthly", "yearly"],
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    autoRenew: {
      type: Boolean,
      default: true,
    },
    paymentMethod: {
      type: String,
      enum: ["credit_card", "paypal", "bank_transfer"],
    },
    transactionId: String,
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: "USD",
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
subscriptionPlanSchema.index({ isActive: 1, sortOrder: 1 });
userSubscriptionSchema.index({ user: 1, status: 1 });
userSubscriptionSchema.index({ endDate: 1, status: 1 });

// Get active plans
subscriptionPlanSchema.statics.getActivePlans = function () {
  return this.find({ isActive: true }).sort({ sortOrder: 1 });
};

// Check if subscription is active
userSubscriptionSchema.methods.isActive = function () {
  return this.status === "active" && this.endDate > new Date();
};

const SubscriptionPlan = mongoose.model(
  "SubscriptionPlan",
  subscriptionPlanSchema
);
const UserSubscription = mongoose.model(
  "UserSubscription",
  userSubscriptionSchema
);

module.exports = { SubscriptionPlan, UserSubscription };
