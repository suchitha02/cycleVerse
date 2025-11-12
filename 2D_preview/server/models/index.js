// Export all models for easy importing
const Part = require("./Part");
const Category = require("./Category");
const Assembly = require("./Build"); // Note: Build.js contains Assembly model

module.exports = {
  Part,
  Category,
  Assembly,
};
