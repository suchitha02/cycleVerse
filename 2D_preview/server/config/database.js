const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/bike-builder"
    );

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    console.log("💡 Tip: Install MongoDB or use /api/parts-simple endpoints");
    throw error; // Don't exit, let caller handle
  }
};

module.exports = connectDB;
