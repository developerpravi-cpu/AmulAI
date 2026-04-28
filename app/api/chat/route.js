import { GoogleGenerativeAI } from "@google/generative-ai";
import { connectDB } from "@/lib/db";
import Product from "@/lib/models/Product";
import Order from "@/lib/models/Order";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  const { message } = await req.json();

  await connectDB();
  const products = await Product.find();
  console.log("CHAT PRODUCTS:", products);

  // 🧠 AI: extract intent
  const model = genAI.getGenerativeModel({
    model: "models/gemini-flash-latest",
  });

  const prompt = `
You are an assistant for an Amul shop.

Extract intent from user message.

Return ONLY JSON:
{
  "intent": "list | buy | stock | quality | greeting | unknown",
  "product": "product name or null",
  "quantity": number
}

User message: "${message}"
`;

  // const result = await model.generateContent(prompt);
  // let text = result.response.text();
  let text = "";

try {
  const result = await model.generateContent(prompt);
  text = result.response.text();
} catch (err) {
  console.error("Gemini error:", err);
  return Response.json({
    reply: "AI service is temporarily unavailable.",
  });
}

  // 🔴 IMPORTANT: clean AI response (Gemini sometimes adds ```json)
  text = text.replace(/```json|```/g, "").trim();

  let aiData;
  try {
    aiData = JSON.parse(text);
  } catch {
    return Response.json({
      reply: "Sorry, I didn’t understand. Try asking like 'Show products' or 'Buy 2 milk'.",
    });
  }

  const { intent, product, quantity } = aiData;

  // ✅ GREETING
  if (intent === "greeting") {
    return Response.json({
      reply: "Hi! I can help you with products, stock, and orders.",
    });
  }

  // ✅ QUALITY QUESTION
  if (intent === "quality") {
    return Response.json({
      reply:
        "Amul products are generally considered good quality and are widely trusted for dairy products.",
    });
  }

  // ✅ LIST
  // if (intent === "list") {
  //   const list = products
  //     .map((p) => `${p.name} (Stock: ${p.stock})`)
  //     .join(", ");

  //   return Response.json({
  //     reply: list || "No products available",
  //   });
  // }

if (intent === "list") {
  const categories = {};

  // 🧠 Group products by category from DB
  products.forEach((p) => {
    const cat = p.category || "Others";

    if (!categories[cat]) {
      categories[cat] = [];
    }

    categories[cat].push(p);
  });

  let reply = "";

  // 🧾 Build response
  Object.entries(categories).forEach(([cat, items]) => {
    reply += `${cat}\n`;

    items.forEach((p) => {
      reply += `  ${p.name} (stock: ${p.stock})\n`;
    });

    reply += `\n`;
  });

  return Response.json({
    reply: reply.trim() || "No products available",
  });
}

  // FIND PRODUCT
  const found = products.find((p) =>
    product && p.name.toLowerCase().includes(product.toLowerCase())
  );

  // ❗ HANDLE PRODUCT NOT FOUND
  if ((intent === "buy" || intent === "stock") && !found) {
    return Response.json({
      reply: "Product not found. Try 'Show products' to see available items.",
    });
  }

  // ✅ STOCK
  if (intent === "stock" && found) {
    return Response.json({
      reply: `${found.name} stock is ${found.stock}`,
    });
  }

  // ✅ BUY
  if (intent === "buy" && found) {
    const qty = quantity || 1;

    if (found.stock >= qty) {
      found.stock -= qty;
      await found.save();

      await Order.create({
        productName: found.name,
        quantity: qty,
      });

      return Response.json({
        reply: `✅ Purchased ${qty} ${found.name}. Stock: ${found.stock}`,
      });
    } else {
      return Response.json({
        reply: `❌ Only ${found.stock} available`,
      });
    }
  }

  // ✅ SMART FALLBACK
  return Response.json({
    reply:
      "I can help you with:\n• Show products\n• Check stock\n• Buy items\nTry: 'Show products' or 'Buy 2 milk'",
  });
}