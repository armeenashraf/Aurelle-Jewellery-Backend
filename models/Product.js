import mongoose from "mongoose";
import { CATEGORIES, METALS } from "../config/constants.js";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Product name is required"], trim: true },
    category: { type: String, enum: CATEGORIES, required: [true, "Category is required"] },
    metal: { type: String, enum: METALS, default: "gold" }, // tints the placeholder art
    material: { type: String, default: "" }, // e.g. "18k yellow gold"
    gemstone: { type: String, default: "" }, // e.g. "Diamond", leave empty for none
    price: { type: Number, required: [true, "Price is required"], min: 0 },
    description: { type: String, default: "" },
    image: { type: String, default: "" }, // full URL or "/uploads/xyz.jpg". Empty = generated art
    stock: { type: Number, default: 1, min: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
