import { connectDB } from "@/lib/db";
import Order from "@/lib/models/Order";

export async function GET() {
  await connectDB();
  const orders = await Order.find().sort({ date: -1 });
  return Response.json(orders);
}