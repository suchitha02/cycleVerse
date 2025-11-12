const mongoose = require("mongoose");
const connectDB = require("../config/database");

// Import models
const { SubscriptionPlan } = require("../models/Subscription");
const Challenge = require("../models/Challenge");
const { ForumPost, Event, GalleryItem } = require("../models/Community");

const seedSubscriptionPlans = async () => {
  try {
    // Clear existing plans
    await SubscriptionPlan.deleteMany({});

    const plans = [
      {
        name: "free",
        displayName: "Free",
        description: "Perfect for getting started with bike building",
        price: {
          monthly: 0,
          yearly: 0,
        },
        features: [
          {
            name: "Basic 2D bike builder",
            description: "Access to core building tools",
          },
          {
            name: "5 saved builds",
            description: "Store up to 5 bike configurations",
          },
          {
            name: "Community access",
            description: "Join forums and discussions",
          },
          {
            name: "Basic parts library",
            description: "Access to standard components",
          },
        ],
        limits: {
          maxBuilds: 5,
          maxParts: 50,
          maxChallenges: 3,
          storageGB: 0.5,
        },
        benefits: {
          prioritySupport: false,
          earlyAccess: false,
          customization: false,
          analytics: false,
        },
        sortOrder: 1,
      },
      {
        name: "basic",
        displayName: "Basic Pro",
        description: "Enhanced features for serious bike enthusiasts",
        price: {
          monthly: 9.99,
          yearly: 99.99,
        },
        features: [
          {
            name: "Advanced 2D & 3D builder",
            description: "Full access to all building tools",
          },
          {
            name: "Unlimited builds",
            description: "Save as many configurations as you want",
          },
          {
            name: "Premium parts library",
            description: "Access to exclusive components",
          },
          {
            name: "Challenge participation",
            description: "Join all community challenges",
          },
          {
            name: "Build analytics",
            description: "Track your building progress",
          },
        ],
        limits: {
          maxBuilds: -1,
          maxParts: -1,
          maxChallenges: -1,
          storageGB: 5,
        },
        benefits: {
          prioritySupport: true,
          earlyAccess: false,
          customization: true,
          analytics: true,
        },
        sortOrder: 2,
      },
      {
        name: "pro",
        displayName: "Pro Elite",
        description: "Ultimate experience with all premium features",
        price: {
          monthly: 19.99,
          yearly: 199.99,
        },
        features: [
          {
            name: "Everything in Basic Pro",
            description: "All Basic Pro features included",
          },
          {
            name: "Priority support + free accessories",
            description: "Get help fast plus bonus items",
          },
          {
            name: "Early event & challenge registration",
            description: "First access to new content",
          },
          {
            name: "In-app ride metrics & route recommendations",
            description: "Advanced tracking features",
          },
          { name: "Custom branding", description: "Personalize your builds" },
          {
            name: "Export to CAD",
            description: "Professional design integration",
          },
        ],
        limits: {
          maxBuilds: -1,
          maxParts: -1,
          maxChallenges: -1,
          storageGB: 50,
        },
        benefits: {
          prioritySupport: true,
          earlyAccess: true,
          customization: true,
          analytics: true,
        },
        sortOrder: 3,
      },
    ];

    await SubscriptionPlan.insertMany(plans);
    console.log("✅ Subscription plans seeded successfully");
  } catch (error) {
    console.error("❌ Error seeding subscription plans:", error);
  }
};

const seedChallenges = async () => {
  try {
    // Clear existing challenges
    await Challenge.deleteMany({});

    const challenges = [
      {
        title: "Speed Demon Build",
        description:
          "Create the fastest bike possible using aerodynamic components and lightweight materials. Focus on speed and efficiency.",
        type: "build",
        difficulty: "intermediate",
        requirements: {
          minParts: 8,
          maxParts: 15,
          requiredCategories: ["frames", "wheels", "handlebars"],
          timeLimit: 60,
        },
        rewards: {
          points: 500,
          badges: ["Speed Builder", "Aerodynamic Expert"],
        },
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        featured: true,
      },
      {
        title: "Mountain Conqueror",
        description:
          "Build a rugged mountain bike capable of handling the toughest terrain. Durability and grip are key.",
        type: "build",
        difficulty: "advanced",
        requirements: {
          minParts: 10,
          maxParts: 20,
          requiredCategories: [
            "frames",
            "wheels",
            "brakes",
            "front-supporters",
          ],
        },
        rewards: {
          points: 750,
          badges: ["Mountain Master", "Terrain Tamer"],
        },
        startDate: new Date(),
        endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
        featured: true,
      },
      {
        title: "Beginner's First Ride",
        description:
          "Perfect for newcomers! Build your first complete bike with guidance and tips.",
        type: "build",
        difficulty: "beginner",
        requirements: {
          minParts: 5,
          maxParts: 10,
          requiredCategories: ["frames", "wheels"],
        },
        rewards: {
          points: 200,
          badges: ["First Builder", "Getting Started"],
        },
        startDate: new Date(),
        endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
        featured: false,
      },
    ];

    await Challenge.insertMany(challenges);
    console.log("✅ Challenges seeded successfully");
  } catch (error) {
    console.error("❌ Error seeding challenges:", error);
  }
};

const seedCommunityContent = async () => {
  try {
    // Clear existing content
    await ForumPost.deleteMany({});
    await Event.deleteMany({});
    await GalleryItem.deleteMany({});

    // Sample forum posts (without user references for now)
    const forumPosts = [
      {
        title: "Welcome to the BikeBuilder Community!",
        content:
          "This is the official welcome post for our community. Share your builds, ask questions, and connect with fellow bike enthusiasts!",
        category: "general",
        tags: ["welcome", "community", "introduction"],
        isPinned: true,
      },
      {
        title: "Tips for Building Your First Mountain Bike",
        content:
          "Here are some essential tips for newcomers looking to build their first mountain bike. Focus on frame geometry, suspension, and tire selection...",
        category: "tips",
        tags: ["mountain bike", "beginner", "tips"],
      },
    ];

    // Sample events
    const events = [
      {
        title: "Virtual Bike Building Workshop",
        description:
          "Join us for a comprehensive workshop on advanced bike building techniques. Learn from experts and get your questions answered!",
        type: "workshop",
        location: {
          type: "virtual",
          virtualLink: "https://meet.example.com/bike-workshop",
        },
        dateTime: {
          start: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
          end: new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000
          ), // 2 hours duration
        },
        capacity: 50,
        requirements: {
          minLevel: "beginner",
          equipment: ["Computer", "Internet connection"],
        },
      },
      {
        title: "Annual Bike Building Competition",
        description:
          "Compete with builders from around the world in our annual competition. Categories for all skill levels!",
        type: "competition",
        location: {
          type: "virtual",
        },
        dateTime: {
          start: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
          end: new Date(Date.now() + 37 * 24 * 60 * 60 * 1000), // 7 days duration
        },
        prizes: [
          {
            position: 1,
            description: "Premium Pro Subscription (1 year)",
            value: 199.99,
          },
          {
            position: 2,
            description: "Basic Pro Subscription (6 months)",
            value: 59.99,
          },
          { position: 3, description: "Exclusive Builder Badge", value: 0 },
        ],
      },
    ];

    // Note: We're not inserting these yet because they need user references
    // They will be created when users interact with the system

    console.log("✅ Community content structure prepared");
  } catch (error) {
    console.error("❌ Error preparing community content:", error);
  }
};

const seedAll = async () => {
  try {
    await connectDB();
    console.log("🌱 Starting database seeding...");

    await seedSubscriptionPlans();
    await seedChallenges();
    await seedCommunityContent();

    console.log("🎉 Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("💥 Database seeding failed:", error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedAll();
}

module.exports = {
  seedSubscriptionPlans,
  seedChallenges,
  seedCommunityContent,
  seedAll,
};
