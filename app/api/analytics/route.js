import { connectDB } from "@/lib/db";
import Order from "@/lib/models/Order";

export async function GET() {
  await connectDB();

  const result = await Order.aggregate([
    {
      $group: {
        _id: "$productName",
        totalSold: { $sum: "$quantity" },
      },
    },
    {
      $sort: { totalSold: -1 },
    },
  ]);

  return Response.json(result);
}