import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import ProductModel from "@/models/Product.model";

// GET — সব products
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const limit    = parseInt(searchParams.get("limit") || "20");
    const page     = parseInt(searchParams.get("page")  || "1");
    const skip     = (page - 1) * limit;

    const query = category ? { category, isActive: true } : { isActive: true };

    const [products, total] = await Promise.all([
      ProductModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ProductModel.countDocuments(query),
    ]);

    return NextResponse.json({
      success:  true,
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

// POST — নতুন product (vendor/admin only)
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();

    const {
      vendorId, name, description, category,
      basePrice, quantity, unit, harvestDate,
      expiryDate, certifications, images,
    } = body;

    if (!vendorId || !name || !basePrice || !harvestDate) {
      return NextResponse.json(
        { message: "vendorId, name, basePrice, harvestDate are required" },
        { status: 400 }
      );
    }

    // Slug generate
    const slug = name.toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") + "-" + Date.now();

    // Dynamic price calculate
    const harvest    = new Date(harvestDate);
    const days       = Math.max(0, Math.floor((Date.now() - harvest.getTime()) / 86_400_000));
    const discount   = Math.min(days * 0.05, 0.60);
    const currentPrice = Math.max(
      Math.round(basePrice * (1 - discount) * 100) / 100,
      Math.round(basePrice * 0.40 * 100) / 100
    );

    const product = await ProductModel.create({
      vendorId,
      name,
      slug,
      description:    description    || "",
      category:       category       || "Vegetables",
      basePrice,
      currentPrice,
      quantity:       quantity       || 0,
      unit:           unit           || "kg",
      harvestDate:    new Date(harvestDate),
      expiryDate:     expiryDate ? new Date(expiryDate) : new Date(Date.now() + 7 * 86_400_000),
      certifications: certifications || [],
      images:         images         || [],
      stock:          quantity > 10 ? "In Stock" : quantity > 0 ? "Low Stock" : "Out of Stock",
      isActive: true,
    });

    return NextResponse.json(
      { success: true, message: "Product created!", product },
      { status: 201 }
    );

  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}