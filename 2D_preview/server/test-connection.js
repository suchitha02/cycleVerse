const mongoose = require("mongoose");
const connectDB = require("./config/database");

async function testConnection() {
  try {
    console.log("🔍 Testing MongoDB connection...");

    await connectDB();
    console.log("✅ MongoDB connection successful!");

    // Test if we have categories
    const Category = require("./models/Category");
    const categoryCount = await Category.countDocuments();
    console.log(`📊 Categories in database: ${categoryCount}`);

    // Test if we have parts
    const Part = require("./models/Part");
    const partCount = await Part.countDocuments();
    console.log(`🔧 Parts in database: ${partCount}`);

    if (categoryCount === 0) {
      console.log("⚠️  No categories found. Run: npm run seed:parts");
    }

    if (partCount === 0) {
      console.log("⚠️  No parts found. Run: npm run seed:parts");
    }

    if (categoryCount > 0 && partCount > 0) {
      console.log("🎉 Database is properly seeded and ready!");
    }

    process.exit(0);
  } catch (error) {
    console.error("❌ Connection test failed:", error.message);

    if (error.message.includes("ECONNREFUSED")) {
      console.log("💡 MongoDB is not running. Please start MongoDB service.");
    }

    process.exit(1);
  }
}

testConnection();
