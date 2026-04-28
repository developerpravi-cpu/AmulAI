import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  productName: String,
  quantity: Number,
  date: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Order ||
  mongoose.model("Order", orderSchema);