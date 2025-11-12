const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

// Load parts data from JSON file AND scan image directories
const loadPartsData = () => {
  try {
    const partsJsonPath = path.join(__dirname, "../data/parts.json");
    let partsData = JSON.parse(fs.readFileSync(partsJsonPath, "utf8"));

    // Add missing parts from image directories
    const additionalParts = scanImageDirectories();
    partsData = { ...partsData, ...additionalParts };

    return partsData;
  } catch (error) {
    console.error("Error loading parts data:", error);
    return {};
  }
};

// Scan image directories for parts not in JSON
const scanImageDirectories = () => {
  const additionalParts = {};
  const partsDir = path.join(__dirname, "../public/images/parts");

  try {
    // Scan frames directory
    const framesDir = path.join(partsDir, "frames");
    if (fs.existsSync(framesDir)) {
      const frameTypes = fs
        .readdirSync(framesDir, { withFileTypes: true })
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => dirent.name);

      frameTypes.forEach((frameType) => {
        const frameTypeDir = path.join(framesDir, frameType);
        const frameFiles = fs
          .readdirSync(frameTypeDir)
          .filter((file) => /\.(png|jpg|jpeg)$/i.test(file));

        frameFiles.forEach((file) => {
          const partId = `frame_${frameType}_${path.parse(file).name}`;
          additionalParts[partId] = {
            category: "frames",
            image_path: `/images/parts/frames/${encodeURIComponent(
              frameType
            )}/${encodeURIComponent(file)}`,
            attachment_points: {
              anchor_1: { x: 400, y: 300 },
            },
          };
        });
      });
    }

    // Scan brakes directory
    const brakesDir = path.join(partsDir, "brakes");
    if (fs.existsSync(brakesDir)) {
      const brakeTypes = fs
        .readdirSync(brakesDir, { withFileTypes: true })
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => dirent.name);

      brakeTypes.forEach((brakeType) => {
        const brakeTypeDir = path.join(brakesDir, brakeType);
        const brakeFiles = fs
          .readdirSync(brakeTypeDir)
          .filter((file) => /\.(png|jpg|jpeg)$/i.test(file));

        brakeFiles.forEach((file) => {
          const partId = `brake_${brakeType}_${path.parse(file).name}`;
          additionalParts[partId] = {
            category: "brakes",
            image_path: `/images/parts/brakes/${encodeURIComponent(
              brakeType
            )}/${encodeURIComponent(file)}`,
            attachment_points: {
              anchor_1: { x: 300, y: 350 },
            },
          };
        });
      });
    }

    // Scan other missing directories
    const otherDirs = [
      "front-wheels",
      "back-wheels",
      "front-supporters",
      "back-supporters",
    ];
    otherDirs.forEach((dirName) => {
      const dirPath = path.join(partsDir, dirName);
      if (fs.existsSync(dirPath)) {
        const files = fs
          .readdirSync(dirPath)
          .filter((file) => /\.(png|jpg|jpeg)$/i.test(file));

        files.forEach((file) => {
          const partId = `${dirName}_${path.parse(file).name}`;
          additionalParts[partId] = {
            category: dirName,
            image_path: `/images/parts/${dirName}/${encodeURIComponent(file)}`,
            attachment_points: {
              anchor_1: { x: 200, y: 200 },
            },
          };
        });
      }
    });
  } catch (error) {
    console.error("Error scanning image directories:", error);
  }

  return additionalParts;
};

// Get all categories from parts data
const getCategories = (partsData) => {
  const categoryMap = new Map();

  Object.values(partsData).forEach((part) => {
    if (!categoryMap.has(part.category)) {
      const displayName = getCategoryDisplayName(part.category);
      categoryMap.set(part.category, {
        _id: part.category.replace(/\s+/g, "-").toLowerCase(),
        name: part.category,
        displayName: displayName,
        description: `${displayName} components for bike customization`,
        partCount: 0,
        isActive: true,
      });
    }
    categoryMap.get(part.category).partCount++;
  });

  return Array.from(categoryMap.values()).sort((a, b) =>
    a.displayName.localeCompare(b.displayName)
  );
};

// Helper function to get proper display names for categories
const getCategoryDisplayName = (category) => {
  const displayNames = {
    accessories: "Accessories",
    handlebars: "Handlebars",
    paddles: "Pedals",
    saddles: "Saddles",
    wheels: "Wheels",
    brakes: "Brakes",
    frames: "Frames",
    "front-wheels": "Front Wheels",
    "back-wheels": "Back Wheels",
    "front-supporters": "Front Supporters",
    "back-supporters": "Back Supporters",
  };

  return (
    displayNames[category] ||
    category
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  );
};

// Convert parts data to API format
const convertPartsToApiFormat = (partsData) => {
  return Object.entries(partsData).map(([partId, partData]) => ({
    _id: partId.replace(/\s+/g, "-").toLowerCase(),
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
    attachmentPoints: partData.attachment_points || {},
  }));
};

// Helper functions for pricing
const getPriceByCategory = (category) => {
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
    "front-wheels": 200,
    "back-wheels": 200,
    "front-supporters": 75,
    "back-supporters": 75,
  };
  return prices[category] || 100;
};

const getWeightByCategory = (category) => {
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
    "front-wheels": 2.0,
    "back-wheels": 2.0,
    "front-supporters": 0.5,
    "back-supporters": 0.5,
  };
  return weights[category] || 1.0;
};

// @route   GET /api/parts-simple/categories
// @desc    Get all categories (from JSON file)
router.get("/categories", (req, res) => {
  try {
    const partsData = loadPartsData();
    const categories = getCategories(partsData);

    res.json({
      success: true,
      data: categories,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error getting categories:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "Failed to fetch categories",
      },
    });
  }
});

// @route   GET /api/parts-simple/category/:categoryName
// @desc    Get parts by category (from JSON file)
router.get("/category/:categoryName", (req, res) => {
  try {
    const { categoryName } = req.params;
    const partsData = loadPartsData();
    const allParts = convertPartsToApiFormat(partsData);

    // Filter parts by category
    const categoryParts = allParts.filter(
      (part) =>
        part.category === categoryName ||
        part.category.replace(/\s+/g, "-").toLowerCase() === categoryName
    );

    // Get category info
    const categories = getCategories(partsData);
    const category = categories.find(
      (cat) => cat.name === categoryName || cat._id === categoryName
    );

    res.json({
      success: true,
      data: {
        category: category || { name: categoryName, displayName: categoryName },
        parts: categoryParts,
        pagination: {
          page: 1,
          limit: 50,
          total: categoryParts.length,
          pages: 1,
        },
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error getting parts by category:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "Failed to fetch parts for category",
      },
    });
  }
});

// @route   GET /api/parts-simple
// @desc    Get all parts (from JSON file)
router.get("/", (req, res) => {
  try {
    const partsData = loadPartsData();
    const allParts = convertPartsToApiFormat(partsData);

    res.json({
      success: true,
      data: {
        parts: allParts,
        pagination: {
          page: 1,
          limit: 50,
          total: allParts.length,
          pages: 1,
        },
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error getting all parts:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "Failed to fetch parts",
      },
    });
  }
});

module.exports = router;
