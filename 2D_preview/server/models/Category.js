const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const categorySchema = new Schema({
  name: {
    type: String,
    required: [true, "Category name is required"],
    unique: true,
    index: true,
    lowercase: true,
    trim: true,
    maxlength: [50, "Category name cannot exceed 50 characters"],
  },
  displayName: {
    type: String,
    required: [true, "Display name is required"],
    trim: true,
    maxlength: [100, "Display name cannot exceed 100 characters"],
  },
  description: {
    type: String,
    default: "",
    maxlength: [500, "Description cannot exceed 500 characters"],
  },
  sortOrder: {
    type: Number,
    default: 0,
    min: [0, "Sort order cannot be negative"],
  },
  partCount: {
    type: Number,
    default: 0,
    min: [0, "Part count cannot be negative"],
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Additional indexes
categorySchema.index({ sortOrder: 1 });
categorySchema.index({ isActive: 1 });

// Update the updatedAt field before saving
categorySchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});

// Instance methods
categorySchema.methods.updatePartCount = async function () {
  const Part = mongoose.model("Part");
  this.partCount = await Part.countDocuments({
    category: this.name,
    isActive: true,
  });
  return this.save();
};

// Static methods
categorySchema.statics.findActive = function () {
  return this.find({ isActive: true }).sort({ sortOrder: 1 });
};

categorySchema.statics.findWithParts = function () {
  return this.find({ isActive: true, partCount: { $gt: 0 } }).sort({
    sortOrder: 1,
  });
};

// Virtual for getting parts in this category
categorySchema.virtual("parts", {
  ref: "Part",
  localField: "name",
  foreignField: "category",
  match: { isActive: true },
});

module.exports = mongoose.model("Category", categorySchema);
