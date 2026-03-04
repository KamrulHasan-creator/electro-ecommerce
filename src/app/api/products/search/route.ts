import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET(req: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const rawQuery = searchParams.get("query");

    if (!rawQuery) {
      return NextResponse.json([]);
    }

    const query = rawQuery.trim();

    // 🔥 First check total products in DB
    const totalProducts = await Product.countDocuments();
    console.log("Total products in DB:", totalProducts);

    // 🔥 Flexible regex (more powerful)
    const products = await Product.find({
      name: { $regex: new RegExp(query, "i") },
    }).lean();

    console.log("Search query:", query);
    console.log("Matched products:", products.length);

    return NextResponse.json(products);
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}