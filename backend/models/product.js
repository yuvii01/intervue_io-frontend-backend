const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      
    },
    price: {
      type: Number,
      
    },
    discount_percent: {
      type: Number,
      
    },
    discount_price: {
      type: Number
    },
    image: {
      type: String,
      maxLength: 200
    },
    category: {
      type: String
    },
    status: {
      type: Boolean,
      default: true
    },
    venue: {
      type: String
    },
    description: {
      type: String
    },
    current_count: {
      type: Number, 
      default : 0 
    },
    // --- Poll Section ---
    question: {
      type: String,
      required: true,
      trim: true
    },
    options: [
      {
        text: {
          type: String,
          required: true
        },
        votes: {
          type: Number,
          default: 0
        }
      }
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model("Product", ProductSchema);
module.exports = Product;
