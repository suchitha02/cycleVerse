const mongoose = require("mongoose");
const User = require("../models/User");
const Badge = require("../models/Badge");
const Build = require("../models/Build");
const Challenge = require("../models/Challenge");
require("dotenv").config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/cycle-nexus-arena"
    );
    console.log("✅ Connected to MongoDB for seeding");

    // Clear existing data
    await User.deleteMany({});
    await Badge.deleteMany({});
    await Build.deleteMany({});
    await Challenge.deleteMany({});
    console.log("🗑️ Cleared existing data");

    // Seed Badges
    const badges = await Badge.insertMany([
      {
        name: "First Build",
        description: "Upload your first bike build",
        icon: "🚲",
        rarity: "common",
        requirement: "builds",
        requiredValue: 1,
        category: "milestone",
      },
      {
        name: "Popular Builder",
        description: "Get 100 total likes across all builds",
        icon: "❤️",
        rarity: "rare",
        requirement: "likes",
        requiredValue: 100,
        category: "achievement",
      },
      {
        name: "Viral Creator",
        description: "Get 500 total likes across all builds",
        icon: "🔥",
        rarity: "epic",
        requirement: "likes",
        requiredValue: 500,
        category: "achievement",
      },
      {
        name: "Build Master",
        description: "Upload 10 different bike builds",
        icon: "🏆",
        rarity: "epic",
        requirement: "builds",
        requiredValue: 10,
        category: "milestone",
      },
      {
        name: "Community Favorite",
        description: "Get 1000 total likes across all builds",
        icon: "⭐",
        rarity: "legendary",
        requirement: "likes",
        requiredValue: 1000,
        category: "achievement",
      },
      {
        name: "Speed Specialist",
        description: "Create 5 speed-focused builds",
        icon: "⚡",
        rarity: "rare",
        requirement: "speed_builds",
        requiredValue: 5,
        category: "special",
      },
      {
        name: "Mountain Explorer",
        description: "Create 5 mountain bike builds",
        icon: "🏔️",
        rarity: "rare",
        requirement: "mountain_builds",
        requiredValue: 5,
        category: "special",
      },
      {
        name: "Challenge Champion",
        description: "Win your first challenge",
        icon: "🥇",
        rarity: "epic",
        requirement: "challenges_won",
        requiredValue: 1,
        category: "achievement",
      },
    ]);
    console.log(`✅ Seeded ${badges.length} badges`);

    // Seed Users
    const users = await User.insertMany([
      {
        username: "VeloKnight",
        email: "veloknight@example.com",
        password: "password123",
        region: "North America",
        avatar: "🏆",
        bio: "Professional bike builder and speed enthusiast",
        stats: {
          totalLikes: 2450,
          buildsCount: 15,
          challengesWon: 3,
          challengesParticipated: 8,
          speedBuilds: 8,
          mountainBuilds: 4,
          urbanBuilds: 3,
        },
        badges: [
          { badgeId: badges[0]._id }, // First Build
          { badgeId: badges[1]._id }, // Popular Builder
          { badgeId: badges[2]._id }, // Viral Creator
          { badgeId: badges[3]._id }, // Build Master
          { badgeId: badges[5]._id }, // Speed Specialist
          { badgeId: badges[7]._id }, // Challenge Champion
        ],
      },
      {
        username: "BikeBuilder2077",
        email: "bikebuilder@example.com",
        password: "password123",
        region: "Europe",
        avatar: "🚴",
        bio: "Urban cycling advocate and commuter bike specialist",
        stats: {
          totalLikes: 2230,
          buildsCount: 12,
          challengesWon: 2,
          challengesParticipated: 6,
          speedBuilds: 2,
          mountainBuilds: 3,
          urbanBuilds: 7,
        },
        badges: [
          { badgeId: badges[0]._id }, // First Build
          { badgeId: badges[1]._id }, // Popular Builder
          { badgeId: badges[2]._id }, // Viral Creator
          { badgeId: badges[3]._id }, // Build Master
          { badgeId: badges[7]._id }, // Challenge Champion
        ],
      },
      {
        username: "CycleInnovator",
        email: "innovator@example.com",
        password: "password123",
        region: "Asia",
        avatar: "⚡",
        bio: "Innovation-focused builder exploring new technologies",
        stats: {
          totalLikes: 1890,
          buildsCount: 18,
          challengesWon: 1,
          challengesParticipated: 12,
          speedBuilds: 3,
          mountainBuilds: 8,
          urbanBuilds: 4,
          electricBuilds: 3,
        },
        badges: [
          { badgeId: badges[0]._id }, // First Build
          { badgeId: badges[1]._id }, // Popular Builder
          { badgeId: badges[2]._id }, // Viral Creator
          { badgeId: badges[3]._id }, // Build Master
          { badgeId: badges[6]._id }, // Mountain Explorer
          { badgeId: badges[7]._id }, // Challenge Champion
        ],
      },
      {
        username: "ArtisticRider",
        email: "artistic@example.com",
        password: "password123",
        region: "North America",
        avatar: "🎨",
        bio: "Creative designer focusing on aesthetic and artistic builds",
        stats: {
          totalLikes: 1560,
          buildsCount: 8,
          challengesWon: 1,
          challengesParticipated: 4,
          speedBuilds: 1,
          mountainBuilds: 2,
          urbanBuilds: 2,
          vintageBuilds: 3,
        },
        badges: [
          { badgeId: badges[0]._id }, // First Build
          { badgeId: badges[1]._id }, // Popular Builder
          { badgeId: badges[2]._id }, // Viral Creator
          { badgeId: badges[7]._id }, // Challenge Champion
        ],
      },
      {
        username: "SpeedChaser",
        email: "speedchaser@example.com",
        password: "password123",
        region: "Europe",
        avatar: "🏃",
        bio: "Speed demon always chasing the fastest builds",
        stats: {
          totalLikes: 1420,
          buildsCount: 10,
          challengesWon: 2,
          challengesParticipated: 7,
          speedBuilds: 7,
          mountainBuilds: 2,
          urbanBuilds: 1,
        },
        badges: [
          { badgeId: badges[0]._id }, // First Build
          { badgeId: badges[1]._id }, // Popular Builder
          { badgeId: badges[2]._id }, // Viral Creator
          { badgeId: badges[3]._id }, // Build Master
          { badgeId: badges[5]._id }, // Speed Specialist
          { badgeId: badges[7]._id }, // Challenge Champion
        ],
      },
    ]);
    console.log(`✅ Seeded ${users.length} users`);

    // Seed Builds
    const builds = [];
    for (let i = 0; i < users.length; i++) {
      const user = users[i];
      const userBuilds = [
        {
          title: `${user.username}'s Speed Machine`,
          description:
            "Ultra-lightweight carbon frame designed for maximum speed and aerodynamic efficiency",
          userId: user._id,
          imageUrl: "/api/placeholder/400/300",
          category: "speed",
          tags: ["speed", "carbon", "aerodynamic"],
          components: {
            frame: {
              name: "Carbon Fiber Pro",
              brand: "SpeedTech",
              material: "carbon",
              color: "black",
            },
            wheels: {
              name: "Aero Disc 700c",
              brand: "AeroWheels",
              size: "700c",
              type: "road",
            },
            drivetrain: {
              name: "Shimano Ultegra",
              brand: "Shimano",
              speeds: 11,
              type: "electronic",
            },
            brakes: {
              name: "Hydraulic Disc",
              brand: "Shimano",
              type: "disc-hydraulic",
            },
          },
          specifications: { weight: 7.2, price: 4500, difficulty: "advanced" },
          likes: Math.floor(Math.random() * 500) + 100,
          views: Math.floor(Math.random() * 1000) + 200,
        },
        {
          title: `${user.username}'s Mountain Beast`,
          description:
            "Full suspension mountain bike built for extreme terrain and challenging trails",
          userId: user._id,
          imageUrl: "/api/placeholder/400/300",
          category: "mountain",
          tags: ["mountain", "suspension", "extreme"],
          components: {
            frame: {
              name: "Full Suspension MTB",
              brand: "MountainPro",
              material: "aluminum",
              color: "red",
            },
            wheels: {
              name: "Knobby 29er",
              brand: "TrailWheels",
              size: '29"',
              type: "mountain",
            },
            drivetrain: {
              name: "SRAM Eagle",
              brand: "SRAM",
              speeds: 12,
              type: "mechanical",
            },
            brakes: {
              name: "Hydraulic Disc",
              brand: "SRAM",
              type: "disc-hydraulic",
            },
          },
          specifications: {
            weight: 13.5,
            price: 3200,
            difficulty: "intermediate",
          },
          likes: Math.floor(Math.random() * 400) + 80,
          views: Math.floor(Math.random() * 800) + 150,
        },
      ];

      for (const buildData of userBuilds) {
        const build = new Build(buildData);

        // Add some random likes
        const likeCount = buildData.likes;
        const likedBy = [];
        for (let j = 0; j < Math.min(likeCount, users.length - 1); j++) {
          const randomUser = users[Math.floor(Math.random() * users.length)];
          if (
            randomUser._id.toString() !== user._id.toString() &&
            !likedBy.find(
              (like) => like.userId.toString() === randomUser._id.toString()
            )
          ) {
            likedBy.push({ userId: randomUser._id });
          }
        }
        build.likedBy = likedBy;
        build.likes = likedBy.length;

        await build.save();
        builds.push(build);
      }
    }
    console.log(`✅ Seeded ${builds.length} builds`);

    // Seed Challenges
    const challenges = await Challenge.insertMany([
      {
        name: "Electric Dreams Build",
        theme: "E-Bike Innovation",
        description:
          "Design the future of electric mobility with innovative e-bike concepts",
        rules:
          "Create an electric bike concept with unique battery placement and motor integration. Focus on efficiency, aesthetics, and practicality.",
        startDate: new Date("2024-12-01"),
        endDate: new Date("2024-12-15"),
        registrationDeadline: new Date("2024-11-28"),
        status: "upcoming",
        category: "electric",
        difficulty: "advanced",
        maxParticipants: 100,
        rewards: {
          first: {
            points: 1000,
            description: "Winner Badge + 1000 Points + $500 Prize",
          },
          second: {
            points: 500,
            description: "Runner-up Badge + 500 Points + $250 Prize",
          },
          third: {
            points: 250,
            description: "Third Place Badge + 250 Points + $100 Prize",
          },
          participation: {
            points: 50,
            description: "Participation Badge + 50 Points",
          },
        },
        createdBy: users[0]._id,
        isFeatured: true,
      },
      {
        name: "Retro Racer Revival",
        theme: "Vintage Aesthetics",
        description: "Bring classic racing heritage into the modern era",
        rules:
          "Design a modern bike inspired by classic racing cycles from the 60s-80s. Combine vintage aesthetics with modern performance.",
        startDate: new Date("2024-11-15"),
        endDate: new Date("2024-11-30"),
        registrationDeadline: new Date("2024-11-12"),
        status: "active",
        category: "vintage",
        difficulty: "intermediate",
        maxParticipants: 75,
        rewards: {
          first: {
            points: 800,
            description: "Vintage Master Badge + 800 Points",
          },
          second: {
            points: 400,
            description: "Retro Enthusiast Badge + 400 Points",
          },
          third: {
            points: 200,
            description: "Classic Style Badge + 200 Points",
          },
          participation: {
            points: 50,
            description: "Participation Badge + 50 Points",
          },
        },
        createdBy: users[1]._id,
      },
      {
        name: "Urban Commuter Challenge",
        theme: "City Mobility",
        description: "Design the ultimate urban transportation solution",
        rules:
          "Build the ultimate city commuter bike with smart storage solutions, integrated lights, and weather protection.",
        startDate: new Date("2024-10-01"),
        endDate: new Date("2024-10-15"),
        registrationDeadline: new Date("2024-09-28"),
        status: "completed",
        category: "urban",
        difficulty: "beginner",
        maxParticipants: 150,
        rewards: {
          first: {
            points: 600,
            description: "Urban Pioneer Badge + 600 Points",
          },
          second: { points: 300, description: "City Rider Badge + 300 Points" },
          third: { points: 150, description: "Commuter Badge + 150 Points" },
          participation: {
            points: 25,
            description: "Participation Badge + 25 Points",
          },
        },
        winner: {
          first: { userId: users[1]._id, score: 95 },
          second: { userId: users[3]._id, score: 88 },
          third: { userId: users[4]._id, score: 82 },
        },
        createdBy: users[2]._id,
      },
    ]);
    console.log(`✅ Seeded ${challenges.length} challenges`);

    // Add participants to challenges
    for (const challenge of challenges) {
      if (challenge.status === "active" || challenge.status === "completed") {
        // Add random participants
        const participantCount = Math.floor(Math.random() * 50) + 20;
        const participants = [];

        for (let i = 0; i < Math.min(participantCount, users.length); i++) {
          const randomUser = users[Math.floor(Math.random() * users.length)];
          if (
            !participants.find(
              (p) => p.userId.toString() === randomUser._id.toString()
            )
          ) {
            participants.push({
              userId: randomUser._id,
              status:
                challenge.status === "completed" ? "submitted" : "registered",
            });
          }
        }

        challenge.participants = participants;
        await challenge.save();
      }
    }
    console.log("✅ Added participants to challenges");

    console.log("🎉 Database seeding completed successfully!");
    console.log(`
📊 Seeded Data Summary:
- ${users.length} Users
- ${badges.length} Badges  
- ${builds.length} Builds
- ${challenges.length} Challenges

🚀 You can now start the server and test the API endpoints!
    `);
  } catch (error) {
    console.error("❌ Seeding error:", error);
  } finally {
    await mongoose.connection.close();
    console.log("📝 Database connection closed");
  }
};

// Run seeder if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
