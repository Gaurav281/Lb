import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },
    blog: {
      type: String, // HTML or Markdown
      required: true
    },

    telegramLink: {
      type: String,
      required: true
    },

    tags: {
      type: [String],
      default: []
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Gate",
        "Growth",
        "Entertainment",
        "Education",
        "Tools",
        "Resources",
        "Marketing"
      ]
    },


    price: {
      type: Number,
      default: 0
    },

    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },

    downloads: {
      type: Number,
      default: 0
    },

    active: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

/*
  IMPORTANT:
  - Do NOT manually define indexes here
  - unique: true already creates index
  - Avoid duplicate index warnings forever
*/

export default mongoose.model("Product", productSchema);
