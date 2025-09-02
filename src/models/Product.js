
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, default: "general", index: true },
    inStock: { type: Boolean, default: true, index: true },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

// Búsqueda por texto básico en 'name' y 'description'
productSchema.index({ name: "text", description: "text" });

export const Product = mongoose.model("Product", productSchema);
