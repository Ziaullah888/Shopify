const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },
    images: [
      {
        type: String, // URL of image
        required: true,
      },
    ],
    category: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      default: 0,
    },
    variants: [
      {
        color: String,
        size: String,
      },
    ],

    ratings: {
      type: Number,
      default: 0,
    },
    reviews: [
      {
        user: String,
        comment: String,
        rating: Number,
      },
    ],

    SKU: {
      //SKU is like a unique product code to keep track of your products easily.
      type: String,
      unique: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
