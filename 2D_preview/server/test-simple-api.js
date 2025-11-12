const express = require("express");
const path = require("path");

// Test the simple API locally
const partsSimpleRoutes = require("./routes/partsSimple");

const app = express();
app.use("/api/parts-simple", partsSimpleRoutes);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`🧪 Test server running on http://localhost:${PORT}`);
  console.log(
    `📊 Test categories: http://localhost:${PORT}/api/parts-simple/categories`
  );
  console.log(
    `🔧 Test frames: http://localhost:${PORT}/api/parts-simple/category/frames`
  );
  console.log(
    `🛠️  Test brakes: http://localhost:${PORT}/api/parts-simple/category/brakes`
  );
});
