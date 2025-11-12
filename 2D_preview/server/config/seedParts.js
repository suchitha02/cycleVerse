const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const connectDB = require("./database");

// Import models
const Part = require("../models/Part");
const Category = require("../models/Category");

const initialCategories = [
  {
    name: "accessories",
    displayName: "Accessories",
    description: "Additional bike accessories and components",
    sortOrder: 1,
  },
  {
    name: "back wheel and saddle supporter",
    displayName: "Back Supporters",
    description: "Support components for back wheel and saddle",
    sortOrder: 2,
  },
  {
    name: "font wheel and handle supporter",
    displayName: "Front Supporters",
    description: "Support components for front wheel and handlebars",
    sortOrder: 3,
  },
  {
    name: "handlebars",
    displayName: "Handlebars",
    description: "Handlebars for different riding positions and styles",
    sortOrder: 4,
  },
  {
    name: "paddles",
    displayName: "Pedals",
    description: "Bicycle pedals for power transfer",
    sortOrder: 5,
  },
  {
    name: "saddles",
    displayName: "Saddles",
    description: "Comfortable saddles for various riding preferences",
    sortOrder: 6,
  },
  {
    name: "wheels",
    displayName: "Wheels",
    description: "Complete wheel sets including rims, spokes, and hubs",
    sortOrder: 7,
  },
  {
    name: "brakes",
    displayName: "Brakes",
    description: "Brake systems including disc and rim brakes",
    sortOrder: 8,
  },
  {
    name: "frames",
    displayName: "Frames",
    description: "Bicycle frames in various materials and sizes",
    sortOrder: 9,
  },
];

const seedDatabase = async () => {
  try {
    console.log("🌱 Starting comprehensive database seeding...");

    // Connect to database
    await connectDB();

    // Clear existing data
    await Part.deleteMany({});
    await Category.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Insert categories
    const categories = await Category.insertMany(initialCategories);
    console.log(`✅ Seeded ${categories.length} categories`);

    // Load parts from JSON file
    const partsJsonPath = path.join(__dirname, "../data/parts.json");

    if (!fs.existsSync(partsJsonPath)) {
      console.log("❌ Parts JSON file not found at:", partsJsonPath);
      process.exit(1);
    }

    const partsData = JSON.parse(fs.readFileSync(partsJsonPath, "utf8"));
    console.log(`📄 Loaded ${Object.keys(partsData).length} parts from JSON`);

    // Convert JSON data to Part documents
    const partsToInsert = [];

    for (const [partId, partData] of Object.entries(partsData)) {
      const part = {
        name: partId.replace(/-removebg-preview/g, "").replace(/_/g, " "),
        category: partData.category,
        imageUrl: partData.image_path,
        specifications: {
          brand: "Generic",
          material: "Standard",
        },
        position: {
          x: partData.attachment_points?.anchor_1?.x || 200,
          y: partData.attachment_points?.anchor_1?.y || 200,
          zIndex: 1,
        },
        dimensions: {
          width: 100,
          height: 100,
        },
        price: getPriceByCategory(partData.category),
        weight: getWeightByCategory(partData.category),
        isActive: true,
        modelVariations: [partId],
        attachmentPoints: partData.attachment_points || {},
      };

      partsToInsert.push(part);
    }

    // Insert parts in batches
    const batchSize = 50;
    let insertedCount = 0;

    for (let i = 0; i < partsToInsert.length; i += batchSize) {
      const batch = partsToInsert.slice(i, i + batchSize);
      await Part.insertMany(batch);
      insertedCount += batch.length;
      console.log(
        `📦 Inserted batch: ${insertedCount}/${partsToInsert.length} parts`
      );
    }

    // Update category part counts
    for (const category of categories) {
      const partCount = await Part.countDocuments({
        category: category.name,
        isActive: true,
      });

      await Category.findByIdAndUpdate(category._id, {
        partCount,
        updatedAt: new Date(),
      });

      console.log(`📊 ${category.displayName}: ${partCount} parts`);
    }

    console.log("🎉 Database seeding completed successfully!");
    console.log(
      `✅ Total: ${categories.length} categories, ${insertedCount} parts`
    );

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

// Helper functions for default pricing and weights
function getPriceByCategory(category) {
  const prices = {
    accessories: 50,
    "back wheel and saddle supporter": 75,
    "font wheel and handle supporter": 75,
    handlebars: 120,
    paddles: 80,
    saddles: 150,
    wheels: 200,
    brakes: 180,
    frames: 500,
  };
  return prices[category] || 100;
}

function getWeightByCategory(category) {
  const weights = {
    accessories: 0.3,
    "back wheel and saddle supporter": 0.5,
    "font wheel and handle supporter": 0.4,
    handlebars: 0.8,
    paddles: 0.6,
    saddles: 1.2,
    wheels: 2.0,
    brakes: 0.7,
    frames: 3.5,
  };
  return weights[category] || 1.0;
}

// Run seeder if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };
