import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  stock: Number,
  category: String,
});

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);