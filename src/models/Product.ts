import mongoose, { Schema, models } from "mongoose";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },        // <-- frontend থেকে আসছে   // optional
    price: { type: Number, required: true },
    description: { type: String, default: "" },
    category: { type: String, required: true },   // frontend থেকে select করা category
    image: { type: String, default: "" },         // imageUrl path
  },
  { timestamps: true }
);

export default models.Product || mongoose.model("Product", ProductSchema);