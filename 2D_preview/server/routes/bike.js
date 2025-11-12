const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs");
const { createCanvas, loadImage } = require("canvas");
const Part = require("../models/Part");

// POST /api/bike/generate - Generate custom bike image
router.post("/generate", async (req, res) => {
  try {
    const {
      frameStyle,
      handlebarStyle,
      saddleType,
      pedalType,
      mainColor,
      customDetails,
    } = req.body;

    console.log("🎨 Generating bike with config:", req.body);

    // Create canvas
    const canvas = createCanvas(600, 400);
    const ctx = canvas.getContext("2d");

    // Set background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 600, 400);

    // Load and draw parts in correct order (back to front)
    const parts = [];

    // 1. Frame (base layer)
    if (frameStyle) {
      const framePart = await Part.findById(frameStyle);
      if (framePart) {
        parts.push({
          part: framePart,
          position: { x: 300, y: 200 }, // Center
          size: { width: 300, height: 200 },
          zIndex: 1,
        });
      }
    }

    // 2. Saddle
    if (saddleType) {
      const saddlePart = await Part.findById(saddleType);
      if (saddlePart) {
        parts.push({
          part: saddlePart,
          position: { x: 380, y: 140 }, // Top right of frame
          size: { width: 80, height: 40 },
          zIndex: 2,
        });
      }
    }

    // 3. Handlebars
    if (handlebarStyle) {
      const handlebarPart = await Part.findById(handlebarStyle);
      if (handlebarPart) {
        parts.push({
          part: handlebarPart,
          position: { x: 220, y: 160 }, // Front of frame
          size: { width: 100, height: 60 },
          zIndex: 3,
        });
      }
    }

    // 4. Pedals
    if (pedalType) {
      const pedalPart = await Part.findById(pedalType);
      if (pedalPart) {
        parts.push({
          part: pedalPart,
          position: { x: 300, y: 240 }, // Bottom center
          size: { width: 60, height: 30 },
          zIndex: 4,
        });
      }
    }

    // Sort by z-index and draw
    parts.sort((a, b) => a.zIndex - b.zIndex);

    for (const partConfig of parts) {
      try {
        const imagePath = path.join(
          __dirname,
          "../public",
          partConfig.part.imageUrl
        );

        if (fs.existsSync(imagePath)) {
          const image = await loadImage(imagePath);

          // Apply color tint if specified
          if (mainColor && mainColor !== "#000000") {
            ctx.save();
            ctx.globalCompositeOperation = "multiply";
            ctx.fillStyle = mainColor;
            ctx.fillRect(
              partConfig.position.x - partConfig.size.width / 2,
              partConfig.position.y - partConfig.size.height / 2,
              partConfig.size.width,
              partConfig.size.height
            );
            ctx.globalCompositeOperation = "destination-atop";
          }

          ctx.drawImage(
            image,
            partConfig.position.x - partConfig.size.width / 2,
            partConfig.position.y - partConfig.size.height / 2,
            partConfig.size.width,
            partConfig.size.height
          );

          if (mainColor && mainColor !== "#000000") {
            ctx.restore();
          }
        } else {
          console.warn(`Image not found: ${imagePath}`);
        }
      } catch (error) {
        console.error(
          `Failed to load image for part ${partConfig.part.name}:`,
          error
        );
      }
    }

    // Add custom details text if specified
    if (customDetails && customDetails.trim()) {
      ctx.fillStyle = "#333333";
      ctx.font = "12px Arial";
      ctx.textAlign = "center";
      ctx.fillText(customDetails, 300, 350);
    }

    // Save the generated image
    const timestamp = Date.now();
    const filename = `bike-${timestamp}.png`;
    const outputPath = path.join(
      __dirname,
      "../public/images/generated",
      filename
    );

    // Ensure generated directory exists
    const generatedDir = path.join(__dirname, "../public/images/generated");
    if (!fs.existsSync(generatedDir)) {
      fs.mkdirSync(generatedDir, { recursive: true });
    }

    // Save image
    const buffer = canvas.toBuffer("image/png");
    fs.writeFileSync(outputPath, buffer);

    const imageUrl = `/images/generated/${filename}`;

    console.log("✅ Generated bike image:", imageUrl);

    res.json({
      success: true,
      imageUrl: imageUrl,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("❌ Error generating bike:", error);
    res.status(500).json({
      success: false,
      error: {
        code: "GENERATION_ERROR",
        message: error.message,
      },
      timestamp: new Date().toISOString(),
    });
  }
});

module.exports = router;
