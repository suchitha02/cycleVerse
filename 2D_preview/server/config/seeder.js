const mongoose = require("mongoose");
const { Category } = require("../models");
const connectDB = require("./database");

const initialCategories = [
  {
    name: "frame",
    displayName: "Frames",
    description: "Bicycle frames in various materials and sizes",
    sortOrder: 1,
  },
  {
    name: "wheels",
    displayName: "Wheels",
    description: "Complete wheel sets including rims, spokes, and hubs",
    sortOrder: 2,
  },
  {
    name: "tyres",
    displayName: "Tyres",
    description: "Bicycle tyres for different terrains and riding styles",
    sortOrder: 3,
  },
  {
    name: "handlebars",
    displayName: "Handlebars",
    description: "Handlebars for different riding positions and styles",
    sortOrder: 4,
  },
  {
    name: "saddle",
    displayName: "Saddles",
    description: "Comfortable saddles for various riding preferences",
    sortOrder: 5,
  },
  {
    name: "brakes",
    displayName: "Brakes",
    description: "Brake systems including disc and rim brakes",
    sortOrder: 6,
  },
  {
    name: "accessories",
    displayName: "Accessories",
    description: "Additional bike accessories and components",
    sortOrder: 7,
  },
];

const seedCategories = async () => {
  try {
    console.log("🌱 Starting database seeding...");

    // Connect to database
    await connectDB();

    // Clear existing categories
    await Category.deleteMany({});
    console.log("🗑️  Cleared existing categories");

    // Insert initial categories
    const categories = await Category.insertMany(initialCategories);
    console.log(`✅ Seeded ${categories.length} categories`);

    // Display seeded categories
    categories.forEach((category) => {
      console.log(`   - ${category.displayName} (${category.name})`);
    });

    console.log("🎉 Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

// Run seeder if called directly
if (require.main === module) {
  seedCategories();
}

module.exports = { seedCategories, initialCategories };
