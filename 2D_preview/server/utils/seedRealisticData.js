const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/database");

// Import all models
const User = require("../models/User");
const Build = require("../models/Build");
const Challenge = require("../models/Challenge");
const {
  SubscriptionPlan,
  UserSubscription,
} = require("../models/Subscription");
const { ForumPost, Event, GalleryItem } = require("../models/Community");
const {
  UserActivity,
  BuildAnalytics,
  SystemAnalytics,
} = require("../models/Analytics");

// Realistic user data
const realisticUsers = [
  {
    username: "alex_rider",
    email: "alex.martinez@gmail.com",
    password: "SecurePass123!",
    profile: {
      firstName: "Alex",
      lastName: "Martinez",
      bio: "Mountain biking enthusiast from Colorado. Love exploring new trails and pushing limits!",
      location: "Denver, Colorado",
      phone: "+1-555-0123",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    subscription: { type: "pro", isActive: true },
  },
  {
    username: "sarah_cyclist",
    email: "sarah.johnson@outlook.com",
    password: "BikeLife2024!",
    profile: {
      firstName: "Sarah",
      lastName: "Johnson",
      bio: "Road cycling coach and fitness trainer. Helping others achieve their cycling goals.",
      location: "Portland, Oregon",
      phone: "+1-555-0456",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    subscription: { type: "basic", isActive: true },
  },
  {
    username: "mike_trailblazer",
    email: "mike.chen@yahoo.com",
    password: "TrailRider99!",
    profile: {
      firstName: "Mike",
      lastName: "Chen",
      bio: "BMX and trail rider. Building custom bikes for 10+ years. Always up for a challenge!",
      location: "Austin, Texas",
      phone: "+1-555-0789",
      avatar: "https://randomuser.me/api/portraits/men/67.jpg",
    },
    subscription: { type: "pro", isActive: true },
  },
  {
    username: "emma_speedster",
    email: "emma.wilson@gmail.com",
    password: "FastRide2024!",
    profile: {
      firstName: "Emma",
      lastName: "Wilson",
      bio: "Competitive cyclist and bike mechanic. Speed is my passion, precision is my craft.",
      location: "San Francisco, California",
      phone: "+1-555-0321",
      avatar: "https://randomuser.me/api/portraits/women/23.jpg",
    },
    subscription: { type: "basic", isActive: true },
  },
  {
    username: "david_explorer",
    email: "david.brown@hotmail.com",
    password: "Adventure123!",
    profile: {
      firstName: "David",
      lastName: "Brown",
      bio: "Adventure cyclist and photographer. Documenting epic rides across the country.",
      location: "Seattle, Washington",
      phone: "+1-555-0654",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    subscription: { type: "free", isActive: false },
  },
  {
    username: "lisa_commuter",
    email: "lisa.garcia@gmail.com",
    password: "CityRide2024!",
    profile: {
      firstName: "Lisa",
      lastName: "Garcia",
      bio: "Urban commuter and sustainability advocate. Promoting bike culture in the city.",
      location: "New York, New York",
      phone: "+1-555-0987",
      avatar: "https://randomuser.me/api/portraits/women/56.jpg",
    },
    subscription: { type: "basic", isActive: true },
  },
  {
    username: "ryan_mechanic",
    email: "ryan.taylor@gmail.com",
    password: "WrenchTime123!",
    profile: {
      firstName: "Ryan",
      lastName: "Taylor",
      bio: "Professional bike mechanic and custom builder. 15 years of experience in the industry.",
      location: "Boulder, Colorado",
      phone: "+1-555-0147",
      avatar: "https://randomuser.me/api/portraits/men/78.jpg",
    },
    subscription: { type: "pro", isActive: true },
  },
  {
    username: "jessica_racer",
    email: "jessica.lee@outlook.com",
    password: "RaceDay2024!",
    profile: {
      firstName: "Jessica",
      lastName: "Lee",
      bio: "Professional road racer and cycling coach. Competing at national level for 8 years.",
      location: "Los Angeles, California",
      phone: "+1-555-0258",
      avatar: "https://randomuser.me/api/portraits/women/34.jpg",
    },
    subscription: { type: "pro", isActive: true },
  },
];

// Realistic bike builds
const realisticBuilds = [
  {
    name: "Alpine Trail Destroyer",
    parts: [
      {
        part: {
          _id: "frame_carbon_mountain",
          name: "Carbon Mountain Frame",
          category: "frames",
          imageUrl: "/images/parts/frames/carbon-mountain.png",
          price: 1299.99,
          weight: 2.1,
        },
        position: { x: 200, y: 150 },
        zIndex: 1,
        scale: 1,
        rotation: 0,
      },
      {
        part: {
          _id: "wheel_tubeless_29",
          name: "Tubeless 29er Wheels",
          category: "wheels",
          imageUrl: "/images/parts/wheels/tubeless-29.png",
          price: 899.99,
          weight: 1.8,
        },
        position: { x: 100, y: 200 },
        zIndex: 2,
        scale: 1,
        rotation: 0,
      },
    ],
    stats: {
      totalParts: 12,
      totalPrice: 3499.99,
      totalWeight: 12.5,
      buildProgress: 100,
    },
    metadata: {
      selectedCategory: "mountain",
      selectedFrameType: "carbon",
      selectedWheelType: "tubeless",
      selectedSupporterType: "full-suspension",
    },
  },
  {
    name: "Urban Speed Machine",
    parts: [
      {
        part: {
          _id: "frame_aero_road",
          name: "Aero Road Frame",
          category: "frames",
          imageUrl: "/images/parts/frames/aero-road.png",
          price: 2199.99,
          weight: 1.2,
        },
        position: { x: 200, y: 150 },
        zIndex: 1,
        scale: 1,
        rotation: 0,
      },
    ],
    stats: {
      totalParts: 8,
      totalPrice: 4299.99,
      totalWeight: 7.8,
      buildProgress: 85,
    },
  },
];

// Realistic challenges
const realisticChallenges = [
  {
    title: "Mountain Peak Conquest",
    description:
      "Build the ultimate mountain bike capable of conquering the steepest peaks. Focus on durability, grip, and climbing efficiency. Your bike should handle rocky terrain, steep inclines, and technical descents with confidence.",
    type: "build",
    difficulty: "advanced",
    requirements: {
      minParts: 10,
      maxParts: 15,
      requiredCategories: ["frames", "wheels", "brakes", "front-supporters"],
      timeLimit: 120,
    },
    rewards: {
      points: 1000,
      badges: ["Peak Conqueror", "Mountain Master"],
    },
    startDate: new Date(),
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    featured: true,
  },
  {
    title: "Speed Demon Challenge",
    description:
      "Create the fastest road bike possible using aerodynamic components and lightweight materials. Every gram counts, every angle matters. Push the boundaries of speed and efficiency.",
    type: "build",
    difficulty: "expert",
    requirements: {
      minParts: 8,
      maxParts: 12,
      requiredCategories: ["frames", "wheels", "handlebars"],
      timeLimit: 90,
    },
    rewards: {
      points: 1500,
      badges: ["Speed Demon", "Aero Expert"],
    },
    startDate: new Date(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    featured: true,
  },
  {
    title: "Commuter's Dream",
    description:
      "Design the perfect urban commuter bike. Balance comfort, practicality, and style. Your build should handle daily city rides, weather conditions, and storage needs.",
    type: "build",
    difficulty: "intermediate",
    requirements: {
      minParts: 6,
      maxParts: 10,
      requiredCategories: ["frames", "wheels"],
      timeLimit: 60,
    },
    rewards: {
      points: 500,
      badges: ["Urban Rider", "Commuter Pro"],
    },
    startDate: new Date(),
    endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    featured: false,
  },
];

// Realistic forum posts
const realisticForumPosts = [
  {
    title: "Best Carbon Frame for Under $2000?",
    content:
      "Hey everyone! I'm looking to upgrade my aluminum frame to carbon but have a budget of around $2000. I mainly do weekend trail rides and some light racing. Any recommendations? I've been looking at the Trek Emonda and Specialized Tarmac series. What are your thoughts on durability vs weight?",
    category: "general",
    tags: ["carbon-frame", "budget", "recommendations", "trail-riding"],
    isPinned: false,
  },
  {
    title: "Tubeless Tire Setup - Complete Guide",
    content:
      "After years of dealing with punctures, I finally made the switch to tubeless. Here's my complete guide for anyone considering the change:\n\n1. Choose the right rim tape\n2. Use proper tubeless valves\n3. Sealant recommendations by tire type\n4. Common troubleshooting tips\n\nFeel free to ask questions below!",
    category: "tips",
    tags: ["tubeless", "tires", "maintenance", "guide"],
    isPinned: true,
  },
  {
    title: "Epic Ride Report: Colorado Trail Section 8",
    content:
      "Just completed a 3-day bikepacking trip on Colorado Trail Section 8. The views were absolutely incredible! Started at Kenosha Pass and ended at Gold Hill. Total distance: 78 miles with 8,500ft of elevation gain. My custom mountain build performed flawlessly. Photos and detailed route info in the comments!",
    category: "general",
    tags: ["colorado-trail", "bikepacking", "mountain-biking", "ride-report"],
    isPinned: false,
  },
];

// Realistic events
const realisticEvents = [
  {
    title: "Advanced Bike Building Workshop",
    description:
      "Join professional mechanic Ryan Taylor for an intensive 4-hour workshop covering advanced bike building techniques. Learn about frame geometry, component compatibility, and professional assembly methods. Limited to 12 participants for hands-on experience.",
    type: "workshop",
    location: {
      type: "physical",
      address: "Boulder Bike Shop, 1234 Pearl Street, Boulder, CO 80302",
      coordinates: { lat: 40.015, lng: -105.2705 },
    },
    dateTime: {
      start: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      end: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000),
    },
    capacity: 12,
    requirements: {
      minLevel: "intermediate",
      equipment: ["Basic tools", "Safety glasses", "Work clothes"],
    },
  },
  {
    title: "Virtual Bike Design Competition",
    description:
      "Compete with builders worldwide in our monthly design competition! This month's theme: 'Future of Urban Mobility'. Submit your most innovative city bike design. Judged by industry professionals on creativity, functionality, and sustainability.",
    type: "competition",
    location: {
      type: "virtual",
      virtualLink: "https://meet.bikebuilder.com/competition-2024",
    },
    dateTime: {
      start: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      end: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    },
    prizes: [
      {
        position: 1,
        description: "Pro Elite Subscription (1 year) + $500 parts credit",
        value: 699.99,
      },
      {
        position: 2,
        description: "Basic Pro Subscription (6 months) + $250 parts credit",
        value: 309.99,
      },
      {
        position: 3,
        description: "Custom Builder Badge + $100 parts credit",
        value: 100.0,
      },
    ],
  },
];

// Realistic gallery items
const realisticGalleryItems = [
  {
    title: "My Custom Gravel Grinder",
    description:
      "2 years in the making! Steel frame with modern components. Perfect for long-distance adventures and weekend exploring.",
    type: "build",
    content: {
      images: [
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=60",
        "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=60",
      ],
    },
    tags: ["gravel", "custom-build", "steel-frame", "adventure"],
    featured: true,
  },
  {
    title: "Sunrise Ride in the Rockies",
    description:
      "Caught this amazing sunrise during my morning ride. Sometimes you just have to stop and appreciate the view!",
    type: "photo",
    content: {
      images: [
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=60",
      ],
    },
    tags: ["sunrise", "mountains", "photography", "inspiration"],
    featured: false,
  },
];

async function seedRealisticData() {
  try {
    await connectDB();
    console.log("🌱 Starting realistic data seeding...\n");

    // Clear existing data
    console.log("🧹 Clearing existing data...");
    await User.deleteMany({});
    await Build.deleteMany({});
    await Challenge.deleteMany({});
    await UserSubscription.deleteMany({});
    await ForumPost.deleteMany({});
    await Event.deleteMany({});
    await GalleryItem.deleteMany({});
    await UserActivity.deleteMany({});
    await BuildAnalytics.deleteMany({});
    console.log("✅ Existing data cleared\n");

    // Create users
    console.log("👥 Creating realistic users...");
    const createdUsers = [];
    for (const userData of realisticUsers) {
      const hashedPassword = await bcrypt.hash(userData.password, 12);
      const user = new User({
        ...userData,
        password: hashedPassword,
        lastLogin: new Date(
          Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
        ), // Random login within last week
      });
      await user.save();
      createdUsers.push(user);

      // Create user activity for registration
      await UserActivity.create({
        user: user._id,
        action: "register",
        timestamp: user.createdAt,
      });

      // Create random login activities
      const loginCount = Math.floor(Math.random() * 10) + 1;
      for (let i = 0; i < loginCount; i++) {
        await UserActivity.create({
          user: user._id,
          action: "login",
          timestamp: new Date(
            Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
          ),
        });
      }
    }
    console.log(`✅ Created ${createdUsers.length} users\n`);

    // Create subscriptions for users with active subscriptions
    console.log("💳 Creating user subscriptions...");
    const plans = await SubscriptionPlan.find({});
    let subscriptionCount = 0;

    for (const user of createdUsers) {
      if (user.subscription.isActive) {
        const plan = plans.find((p) => p.name === user.subscription.type);
        if (plan) {
          const startDate = new Date(
            Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000
          ); // Random start within last 60 days
          const endDate = new Date(
            startDate.getTime() + 30 * 24 * 60 * 60 * 1000
          ); // 30 days from start

          const subscription = new UserSubscription({
            user: user._id,
            plan: plan._id,
            status: "active",
            billingCycle: Math.random() > 0.7 ? "yearly" : "monthly",
            startDate,
            endDate,
            paymentMethod: ["credit_card", "paypal", "bank_transfer"][
              Math.floor(Math.random() * 3)
            ],
            amount: plan.price.monthly,
            transactionId: `txn_${Date.now()}_${Math.random()
              .toString(36)
              .substr(2, 9)}`,
          });
          await subscription.save();
          subscriptionCount++;

          // Log subscription activity
          await UserActivity.create({
            user: user._id,
            action: "subscription_purchased",
            timestamp: startDate,
            details: {
              planId: plan._id,
              planName: plan.name,
              amount: plan.price.monthly,
            },
          });
        }
      }
    }
    console.log(`✅ Created ${subscriptionCount} subscriptions\n`);

    // Create builds
    console.log("🔧 Creating bike builds...");
    let buildCount = 0;
    for (let i = 0; i < createdUsers.length; i++) {
      const user = createdUsers[i];
      const buildsToCreate = Math.floor(Math.random() * 3) + 1; // 1-3 builds per user

      for (let j = 0; j < buildsToCreate; j++) {
        const buildTemplate = realisticBuilds[j % realisticBuilds.length];
        const build = new Build({
          ...buildTemplate,
          name: `${buildTemplate.name} - ${user.profile.firstName}'s Build`,
          // Note: We're not setting user field here as it's not in the Build model
          // In a real scenario, you might want to add a user field to the Build model
        });
        await build.save();
        buildCount++;

        // Log build activity
        await UserActivity.create({
          user: user._id,
          action: "build_created",
          timestamp: new Date(
            Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
          ),
          details: {
            buildId: build._id,
            buildName: build.name,
          },
        });

        // Create build analytics
        await BuildAnalytics.create({
          build: build._id,
          user: user._id,
          metrics: {
            timeSpent: Math.floor(Math.random() * 7200) + 1800, // 30 minutes to 2 hours
            partsAdded: build.parts.length,
            saves: Math.floor(Math.random() * 10) + 1,
            views: Math.floor(Math.random() * 100) + 10,
          },
          performance: {
            loadTime: Math.floor(Math.random() * 2000) + 500,
            renderTime: Math.floor(Math.random() * 1000) + 200,
          },
        });
      }
    }
    console.log(`✅ Created ${buildCount} builds\n`);

    // Create challenges
    console.log("🏆 Creating challenges...");
    const createdChallenges = [];
    for (const challengeData of realisticChallenges) {
      const challenge = new Challenge(challengeData);
      await challenge.save();
      createdChallenges.push(challenge);

      // Add random participants
      const participantCount = Math.floor(Math.random() * 5) + 2;
      for (let i = 0; i < participantCount && i < createdUsers.length; i++) {
        const user = createdUsers[i];
        challenge.participants.push({
          user: user._id,
          status: ["joined", "in_progress", "completed"][
            Math.floor(Math.random() * 3)
          ],
          joinedAt: new Date(
            Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000
          ),
        });

        // Log challenge activity
        await UserActivity.create({
          user: user._id,
          action: "challenge_joined",
          timestamp: new Date(
            Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000
          ),
          details: {
            challengeId: challenge._id,
            challengeTitle: challenge.title,
          },
        });
      }
      await challenge.save();
    }
    console.log(`✅ Created ${createdChallenges.length} challenges\n`);

    // Create forum posts
    console.log("💬 Creating forum posts...");
    for (let i = 0; i < realisticForumPosts.length; i++) {
      const postData = realisticForumPosts[i];
      const author = createdUsers[i % createdUsers.length];

      const post = new ForumPost({
        ...postData,
        author: author._id,
      });
      await post.save();

      // Add random likes and replies
      const likeCount = Math.floor(Math.random() * 15) + 1;
      for (let j = 0; j < likeCount && j < createdUsers.length; j++) {
        post.likes.push({
          user: createdUsers[j]._id,
          createdAt: new Date(
            Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
          ),
        });
      }

      // Add replies
      const replyCount = Math.floor(Math.random() * 5) + 1;
      for (let j = 0; j < replyCount && j < createdUsers.length; j++) {
        post.replies.push({
          author: createdUsers[j]._id,
          content: `Great post! I've had similar experiences with ${postData.tags[0]}. Thanks for sharing your insights.`,
          createdAt: new Date(
            Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000
          ),
        });
      }

      await post.save();

      // Log forum activity
      await UserActivity.create({
        user: author._id,
        action: "forum_post_created",
        timestamp: post.createdAt,
        details: {
          postId: post._id,
          category: post.category,
          title: post.title,
        },
      });
    }
    console.log(`✅ Created ${realisticForumPosts.length} forum posts\n`);

    // Create events
    console.log("📅 Creating events...");
    for (let i = 0; i < realisticEvents.length; i++) {
      const eventData = realisticEvents[i];
      const organizer = createdUsers[i % createdUsers.length];

      const event = new Event({
        ...eventData,
        organizer: organizer._id,
      });

      // Add random participants
      const participantCount = Math.floor(Math.random() * 8) + 2;
      for (let j = 0; j < participantCount && j < createdUsers.length; j++) {
        event.participants.push({
          user: createdUsers[j]._id,
          status: "registered",
          registeredAt: new Date(
            Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
          ),
        });

        // Log event activity
        await UserActivity.create({
          user: createdUsers[j]._id,
          action: "event_joined",
          timestamp: new Date(
            Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000
          ),
          details: {
            eventId: event._id,
            eventTitle: event.title,
          },
        });
      }

      await event.save();
    }
    console.log(`✅ Created ${realisticEvents.length} events\n`);

    // Create gallery items
    console.log("🖼️ Creating gallery items...");
    for (let i = 0; i < realisticGalleryItems.length; i++) {
      const itemData = realisticGalleryItems[i];
      const author = createdUsers[i % createdUsers.length];

      const item = new GalleryItem({
        ...itemData,
        author: author._id,
      });

      // Add random likes and comments
      const likeCount = Math.floor(Math.random() * 20) + 5;
      for (let j = 0; j < likeCount && j < createdUsers.length; j++) {
        item.likes.push({
          user: createdUsers[j]._id,
          createdAt: new Date(
            Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000
          ),
        });
      }

      const commentCount = Math.floor(Math.random() * 8) + 2;
      for (let j = 0; j < commentCount && j < createdUsers.length; j++) {
        item.comments.push({
          author: createdUsers[j]._id,
          content:
            "Amazing build! Love the attention to detail. What's the total weight?",
          createdAt: new Date(
            Date.now() - Math.random() * 8 * 24 * 60 * 60 * 1000
          ),
        });
      }

      await item.save();

      // Log gallery activity
      await UserActivity.create({
        user: author._id,
        action: "gallery_item_uploaded",
        timestamp: item.createdAt,
        details: {
          itemId: item._id,
          type: item.type,
          title: item.title,
        },
      });
    }
    console.log(`✅ Created ${realisticGalleryItems.length} gallery items\n`);

    // Create system analytics
    console.log("📊 Creating system analytics...");
    for (let i = 0; i < 30; i++) {
      // Last 30 days
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      await SystemAnalytics.create({
        date,
        metrics: {
          activeUsers: Math.floor(Math.random() * 50) + 20,
          newUsers: Math.floor(Math.random() * 5) + 1,
          totalBuilds: Math.floor(Math.random() * 20) + 10,
          newBuilds: Math.floor(Math.random() * 8) + 2,
          completedChallenges: Math.floor(Math.random() * 10) + 1,
          subscriptionPurchases: Math.floor(Math.random() * 3) + 1,
          forumPosts: Math.floor(Math.random() * 15) + 5,
          eventParticipants: Math.floor(Math.random() * 25) + 10,
        },
        performance: {
          averageLoadTime: Math.floor(Math.random() * 1000) + 500,
          averageRenderTime: Math.floor(Math.random() * 500) + 200,
          errorRate: Math.random() * 0.05,
          uptime: 99.5 + Math.random() * 0.5,
        },
      });
    }
    console.log("✅ Created 30 days of system analytics\n");

    console.log("🎉 Realistic data seeding completed successfully!");
    console.log("\n📊 Summary:");
    console.log(`   👥 Users: ${createdUsers.length}`);
    console.log(`   💳 Subscriptions: ${subscriptionCount}`);
    console.log(`   🔧 Builds: ${buildCount}`);
    console.log(`   🏆 Challenges: ${createdChallenges.length}`);
    console.log(`   💬 Forum Posts: ${realisticForumPosts.length}`);
    console.log(`   📅 Events: ${realisticEvents.length}`);
    console.log(`   🖼️ Gallery Items: ${realisticGalleryItems.length}`);
    console.log(
      `   📈 User Activities: ${await UserActivity.countDocuments()}`
    );
    console.log(`   📊 System Analytics: 30 days`);

    process.exit(0);
  } catch (error) {
    console.error("💥 Realistic data seeding failed:", error);
    process.exit(1);
  }
}

// Run seeding if this file is executed directly
if (require.main === module) {
  seedRealisticData();
}

module.exports = { seedRealisticData };
