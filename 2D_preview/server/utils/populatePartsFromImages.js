const fs = require("fs");
const path = require("path");
const Part = require("../models/Part");
const Category = require("../models/Category");

// Category mapping
const CATEGORY_MAPPING = {
  frames: "frame",
  wheels: "wheels",
  handlebars: "handlebars",
  saddles: "saddle",
  brakes: "brakes",
  accessories: "accessories",
  "back wheel and saddle supporter": "accessories",
  "font wheel and handle supporter": "accessories",
  paddles: "accessories",
};

const CATEGORY_DISPLAY_NAMES = {
  frame: "Frames",
  wheels: "Wheels",
  handlebars: "Handlebars",
  saddle: "Saddles",
  brakes: "Brakes",
  accessories: "Accessories",
};

async function populatePartsFromImages() {
  try {
    console.log("🚀 Starting to populate parts from images...");

    const imagesDir = path.join(__dirname, "../public/images/parts");

    // First, create categories
    for (const [folderName, categoryName] of Object.entries(CATEGORY_MAPPING)) {
      const existingCategory = await Category.findOne({ name: categoryName });

      if (!existingCategory) {
        await Category.create({
          name: categoryName,
          displayName: CATEGORY_DISPLAY_NAMES[categoryName],
          description: `${CATEGORY_DISPLAY_NAMES[categoryName]} for bike customization`,
          sortOrder: Object.keys(CATEGORY_MAPPING).indexOf(folderName) + 1,
          partCount: 0,
          isActive: true,
        });
        console.log(
          `✅ Created category: ${CATEGORY_DISPLAY_NAMES[categoryName]}`
        );
      }
    }

    // Then, scan folders and create parts
    let totalParts = 0;

    for (const [folderName, categoryName] of Object.entries(CATEGORY_MAPPING)) {
      const folderPath = path.join(imagesDir, folderName);

      if (!fs.existsSync(folderPath)) {
        console.log(`⚠️  Folder not found: ${folderPath}`);
        continue;
      }

      const files = fs.readdirSync(folderPath);
      let imageFiles = [];

      // Process files and subdirectories
      for (const file of files) {
        const filePath = path.join(folderPath, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
          // Process subdirectory
          const subFiles = fs.readdirSync(filePath);
          const subImageFiles = subFiles
            .filter((subFile) => /\.(png|jpg|jpeg|gif|webp)$/i.test(subFile))
            .map((subFile) => path.join(file, subFile)); // Keep relative path
          imageFiles = imageFiles.concat(subImageFiles);
        } else if (/\.(png|jpg|jpeg|gif|webp)$/i.test(file)) {
          // Direct image file
          imageFiles.push(file);
        }
      }

      console.log(
        `📁 Processing ${folderName}: ${imageFiles.length} images found`
      );

      for (const imageFile of imageFiles) {
        const imageName = path.parse(path.basename(imageFile)).name;
        const imageUrl = `/images/parts/${folderName}/${imageFile}`;

        // Check if part already exists
        const existingPart = await Part.findOne({
          name: imageName,
          category: categoryName,
        });

        if (!existingPart) {
          // Create part name from filename
          const partName = imageName
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, (l) => l.toUpperCase());

          await Part.create({
            name: partName,
            category: categoryName,
            modelVariations: [partName],
            imageUrl: imageUrl,
            specifications: {
              Type: CATEGORY_DISPLAY_NAMES[categoryName],
              Material: "High Quality",
              Compatibility: "Universal",
            },
            position: {
              x: 0,
              y: 0,
              zIndex: 1,
            },
            dimensions: {
              width: 100,
              height: 100,
            },
            price: Math.floor(Math.random() * 200) + 50, // Random price 50-250
            weight: Math.floor(Math.random() * 5) + 1, // Random weight 1-6kg
            isActive: true,
          });

          totalParts++;
          console.log(`  ✅ Created part: ${partName}`);
        }
      }

      // Update category part count
      const categoryPartCount = await Part.countDocuments({
        category: categoryName,
      });
      await Category.updateOne(
        { name: categoryName },
        { partCount: categoryPartCount }
      );
    }

    console.log(`🎉 Successfully populated ${totalParts} parts from images!`);
    console.log("📊 Summary:");

    // Show summary
    for (const categoryName of Object.values(CATEGORY_MAPPING)) {
      const count = await Part.countDocuments({ category: categoryName });
      console.log(`  ${CATEGORY_DISPLAY_NAMES[categoryName]}: ${count} parts`);
    }
  } catch (error) {
    console.error("❌ Error populating parts:", error);
  }
}

module.exports = { populatePartsFromImages };

// Run if called directly
if (require.main === module) {
  const mongoose = require("mongoose");

  // Connect to MongoDB
  mongoose
    .connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/bike-builder"
    )
    .then(() => {
      console.log("📦 Connected to MongoDB");
      return populatePartsFromImages();
    })
    .then(() => {
      console.log("✨ Done!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Error:", error);
      process.exit(1);
    });
}
