const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const partSchema = new Schema({
  name: {
    type: String,
    required: [true, "Part name is required"],
    trim: true,
    maxlength: [100, "Part name cannot exceed 100 characters"],
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    index: true,
    lowercase: true,
    trim: true,
    enum: {
      values: [
        "accessories",
        "back wheel and saddle supporter",
        "font wheel and handle supporter",
        "handlebars",
        "paddles",
        "saddles",
        "wheels",
        "brakes",
        "frames",
      ],
      message:
        "Category must be one of: accessories, back wheel and saddle supporter, font wheel and handle supporter, handlebars, paddles, saddles, wheels, brakes, frames",
    },
  },
  modelVariations: [
    {
      type: String,
      trim: true,
    },
  ],
  imageUrl: {
    type: String,
    required: [true, "Image URL is required"],
    validate: {
      validator: function (v) {
        return /^(https?:\/\/|\/images\/)/.test(v);
      },
      message:
        "Image URL must be a valid URL or local path starting with /images/",
    },
  },
  specifications: {
    type: Map,
    of: String,
    default: {},
  },
  position: {
    x: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "X position cannot be negative"],
    },
    y: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Y position cannot be negative"],
    },
    zIndex: {
      type: Number,
      required: true,
      default: 1,
      min: [1, "Z-index must be at least 1"],
      max: [10, "Z-index cannot exceed 10"],
    },
  },
  dimensions: {
    width: {
      type: Number,
      required: true,
      default: 100,
      min: [1, "Width must be at least 1 pixel"],
    },
    height: {
      type: Number,
      required: true,
      default: 100,
      min: [1, "Height must be at least 1 pixel"],
    },
  },
  price: {
    type: Number,
    default: 0,
    min: [0, "Price cannot be negative"],
  },
  weight: {
    type: Number,
    default: 0,
    min: [0, "Weight cannot be negative"],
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

// Create compound index for efficient queries
partSchema.index({ category: 1, name: 1 });
partSchema.index({ isActive: 1 });
partSchema.index({ price: 1 });

// Update the updatedAt field before saving
partSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});

// Instance methods
partSchema.methods.toJSON = function () {
  const part = this.toObject();
  // Convert specifications Map to plain object for JSON serialization
  if (part.specifications instanceof Map) {
    part.specifications = Object.fromEntries(part.specifications);
  }
  return part;
};

partSchema.methods.addModelVariation = function (variation) {
  if (!this.modelVariations.includes(variation)) {
    this.modelVariations.push(variation);
  }
  return this.save();
};

// Static methods
partSchema.statics.findByCategory = function (category) {
  return this.find({ category, isActive: true }).sort({ name: 1 });
};

partSchema.statics.findActiveWithinPriceRange = function (
  minPrice = 0,
  maxPrice = Infinity
) {
  return this.find({
    isActive: true,
    price: { $gte: minPrice, $lte: maxPrice },
  }).sort({ price: 1 });
};

partSchema.statics.searchParts = function (searchTerm) {
  return this.find({
    isActive: true,
    $or: [
      { name: { $regex: searchTerm, $options: "i" } },
      { category: { $regex: searchTerm, $options: "i" } },
      { modelVariations: { $regex: searchTerm, $options: "i" } },
    ],
  }).sort({ name: 1 });
};

module.exports = mongoose.model("Part", partSchema);
