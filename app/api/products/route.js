import { connectDB } from "@/lib/db";
import Product from "@/lib/models/Product";

// GET - always return array
export async function GET() {
  try {
    await connectDB();
    const products = await Product.find().lean();
    return Response.json(products || []);
  } catch (e) {
    console.error("GET error:", e);
    return Response.json([]);
  }
}

// POST - create OR update stock
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    console.log("BODY:", body);
    const name = body.name?.trim();
    const stock = Number(body.stock) || 0;
    const category = body.category;

    if (!name) {
      return Response.json({ message: "Name required" }, { status: 400 });
    }

    const existing = await Product.findOne({
      name: new RegExp(`^${name}$`, "i"),
    });

    if (existing) {
      existing.stock += stock;
        // ✅ FORCE update category
      existing.category = category || existing.category || "Others";
      await existing.save();
      return Response.json(existing);
    }

    const product = await Product.create({ name, stock, category: category || "Others",});
    return Response.json(product);
  } catch (e) {
    console.error("POST error:", e);
    return Response.json({ message: "Error" }, { status: 500 });
  }
}

export async function DELETE() {
  await connectDB();

  await Product.deleteMany({}); // 🔥 delete all products

  return Response.json({ message: "All products deleted" });
}