const express = require("express");
const {
  SubscriptionPlan,
  UserSubscription,
} = require("../models/Subscription");
const User = require("../models/User");
const { UserActivity } = require("../models/Analytics");
const router = express.Router();

// @route   GET /api/subscriptions/plans
// @desc    Get all subscription plans
router.get("/plans", async (req, res) => {
  try {
    const plans = await SubscriptionPlan.getActivePlans();

    res.json({
      success: true,
      data: plans,
    });
  } catch (error) {
    console.error("Error fetching subscription plans:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "FETCH_PLANS_FAILED",
        message: "Failed to fetch subscription plans",
      },
    });
  }
});

// @route   POST /api/subscriptions/subscribe
// @desc    Subscribe to a plan
router.post("/subscribe", async (req, res) => {
  try {
    const { userId, planId, billingCycle, paymentMethod } = req.body;

    // Validate user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: {
          code: "USER_NOT_FOUND",
          message: "User not found",
        },
      });
    }

    // Validate plan
    const plan = await SubscriptionPlan.findById(planId);
    if (!plan) {
      return res.status(404).json({
        success: false,
        error: {
          code: "PLAN_NOT_FOUND",
          message: "Subscription plan not found",
        },
      });
    }

    // Calculate dates and amount
    const startDate = new Date();
    const endDate = new Date();
    if (billingCycle === "monthly") {
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    const amount =
      billingCycle === "monthly" ? plan.price.monthly : plan.price.yearly;

    // Create subscription
    const subscription = new UserSubscription({
      user: userId,
      plan: planId,
      billingCycle,
      startDate,
      endDate,
      paymentMethod,
      amount,
      status: "active", // In real app, this would be "pending" until payment is confirmed
      transactionId: `txn_${Date.now()}_${Math.random()
        .toString(36)
        .substr(2, 9)}`,
    });

    await subscription.save();

    // Update user subscription
    user.subscription = {
      type: plan.name,
      startDate,
      endDate,
      isActive: true,
    };
    await user.save();

    // Log activity
    await UserActivity.create({
      user: userId,
      action: "subscription_purchased",
      details: {
        planId,
        planName: plan.name,
        billingCycle,
        amount,
      },
    });

    res.status(201).json({
      success: true,
      data: {
        subscription,
        message: "Subscription activated successfully",
      },
    });
  } catch (error) {
    console.error("Subscription error:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "SUBSCRIPTION_FAILED",
        message: "Failed to process subscription",
      },
    });
  }
});

// @route   GET /api/subscriptions/user/:userId
// @desc    Get user's subscription details
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const subscription = await UserSubscription.findOne({
      user: userId,
      status: "active",
    }).populate("plan");

    if (!subscription) {
      return res.json({
        success: true,
        data: null,
        message: "No active subscription found",
      });
    }

    res.json({
      success: true,
      data: subscription,
    });
  } catch (error) {
    console.error("Error fetching user subscription:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "FETCH_SUBSCRIPTION_FAILED",
        message: "Failed to fetch subscription details",
      },
    });
  }
});

module.exports = router;
