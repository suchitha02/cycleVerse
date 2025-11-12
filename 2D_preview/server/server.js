const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/database");
const errorHandler = require("./middleware/errorHandler");

// Import routes
const partsRoutes = require("./routes/parts");
const partsSimpleRoutes = require("./routes/partsSimple");
const assemblyRoutes = require("./routes/assembly");
const scraperRoutes = require("./routes/scraper");
const adminRoutes = require("./routes/admin");
const bikeRoutes = require("./routes/bike");
const buildsRoutes = require("./routes/builds");

// New routes for home_page_main integration
const authRoutes = require("./routes/auth");
const subscriptionRoutes = require("./routes/subscriptions");
const challengeRoutes = require("./routes/challenges");
const communityRoutes = require("./routes/community");

const app = express();
const PORT = process.env.PORT || 5001;

// Connect to database (optional - fallback to JSON file if fails)
connectDB().catch((error) => {
  console.warn("⚠️  MongoDB connection failed, using JSON file fallback");
  console.warn("   Install MongoDB or use /api/parts-simple endpoints");
});

// Middleware
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:8080", // home_page_main
      "http://localhost:8081", // design-resync-main
      "http://localhost:8082", // pedal-pulse-challenges-main
      "http://localhost:8083", // maintenance
      "http://localhost:8084", // cycle-sculpt-studio-main
      "http://localhost:8085", // about
      "http://localhost:8086", // arvind-cyclist-hub-main
      "http://localhost:5173", // 3D_preview
    ],
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Serve static files (images)
app.use("/images", express.static(path.join(__dirname, "public/images")));

// API Routes
app.use("/api/parts", partsRoutes);
app.use("/api/parts-simple", partsSimpleRoutes);
app.use("/api/assembly", assemblyRoutes);
app.use("/api/scraper", scraperRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/bike", bikeRoutes);
app.use("/api/builds", buildsRoutes);

// New API Routes for home_page_main integration
app.use("/api/auth", authRoutes);
app.use("/api/subscriptions", subscriptionRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/community", communityRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Bike Builder API is running",
    timestamp: new Date().toISOString(),
    endpoints: {
      database: "/api/parts/* (requires MongoDB)",
      fallback: "/api/parts-simple/* (uses JSON file)",
    },
  });
});

// Handle 404 routes (must come before error handler)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: "Route not found",
    },
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Bike Builder Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
