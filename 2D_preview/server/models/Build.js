const mongoose = require("mongoose");

const buildSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      default: function () {
        return `Build ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`;
      },
    },
    parts: [
      {
        part: {
          _id: String,
          name: String,
          category: String,
          imageUrl: String,
          price: Number,
          weight: Number,
        },
        position: {
          x: Number,
          y: Number,
        },
        zIndex: Number,
        scale: Number,
        rotation: Number,
      },
    ],
    frame: {
      frame_name: String,
      attachment_points: {
        handlebar: { x: Number, y: Number },
        front_wheel: { x: Number, y: Number },
        back_wheel: { x: Number, y: Number },
        saddle: { x: Number, y: Number },
        front_brake: { x: Number, y: Number },
        back_brake: { x: Number, y: Number },
      },
    },
    stats: {
      totalParts: Number,
      totalPrice: Number,
      totalWeight: Number,
      buildProgress: Number,
    },
    metadata: {
      selectedCategory: String,
      selectedFrameType: String,
      selectedWheelType: String,
      selectedSupporterType: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Build", buildSchema);
