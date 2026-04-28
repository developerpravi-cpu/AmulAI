import { connectDB } from "@/lib/db";
import Product from "@/lib/models/Product";

export async function GET() {
  await connectDB();

  const lowStock = await Product.find({
    stock: { $lt: 20 },
  });

  return Response.json(lowStock);
}