const mongoose = require("mongoose");
const Part = require("../models/Part");
const Category = require("../models/Category");

async function reorganizeCategories() {
  try {
    await mongoose.connect("mongodb://localhost:27017/bike-builder");
    console.log("Connected to MongoDB");

    // Move paddles to accessories
    await Part.updateMany(
      { category: "paddles" },
      { $set: { category: "accessories" } }
    );
    console.log("Moved paddles to accessories");

    // Move supporters to accessories (they're already there but let's make sure)
    await Part.updateMany(
      {
        category: {
          $in: [
            "back wheel and saddle supporter",
            "font wheel and handle supporter",
          ],
        },
      },
      { $set: { category: "accessories" } }
    );
    console.log("Moved supporters to accessories");

    // Remove tyres category (it has 0 parts anyway)
    await Category.deleteOne({ name: "tyres" });
    console.log("Removed empty tyres category");

    // Update part counts for all categories
    const categories = await Category.find();
    for (let category of categories) {
      const count = await Part.countDocuments({
        category: category.name,
        isActive: true,
      });
      await Category.updateOne({ _id: category._id }, { partCount: count });
      console.log(`Updated ${category.displayName}: ${count} parts`);
    }

    console.log("Category reorganization complete");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

reorganizeCategories();
