const mongoose = require("mongoose");
const Part = require("../models/Part");

async function removeDuplicates() {
  try {
    await mongoose.connect("mongodb://localhost:27017/bike-builder");
    console.log("Connected to MongoDB");

    // Find and remove duplicate parts based on name and category
    const duplicates = await Part.aggregate([
      {
        $group: {
          _id: { name: "$name", category: "$category" },
          count: { $sum: 1 },
          docs: { $push: "$_id" },
        },
      },
      { $match: { count: { $gt: 1 } } },
    ]);

    console.log(`Found ${duplicates.length} sets of duplicates`);

    for (let duplicate of duplicates) {
      // Keep the first one, remove the rest
      const toRemove = duplicate.docs.slice(1);
      await Part.deleteMany({ _id: { $in: toRemove } });
      console.log(
        `Removed ${toRemove.length} duplicates of "${duplicate._id.name}"`
      );
    }

    console.log("Duplicate removal complete");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

removeDuplicates();
