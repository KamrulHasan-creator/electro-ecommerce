import mongoose, { Schema, models } from "mongoose";

const OrderSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product" },
    user: String,
    quantity: Number,
    paymentStatus: { type: String, default: "Pending" },
    date: String,
  },
  { timestamps: true }
);

export default models.Order || mongoose.model("Order", OrderSchema);