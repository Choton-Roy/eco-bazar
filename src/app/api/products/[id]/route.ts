import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import ProductModel from "@/models/Product.model";

// GET — single product
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const product = await ProductModel.findById(params.id).lean();

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, product });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

// PUT — product update (vendor/admin)
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const body = await req.json();

    // Dynamic price recalculate if harvestDate changed
    if (body.harvestDate) {
      const harvest  = new Date(body.harvestDate);
      const days     = Math.max(0, Math.floor((Date.now() - harvest.getTime()) / 86_400_000));
      const discount = Math.min(days * 0.05, 0.60);
      body.currentPrice = Math.max(
        Math.round(body.basePrice * (1 - discount) * 100) / 100,
        Math.round(body.basePrice * 0.40 * 100) / 100
      );
    }

    // Stock status update
    if (body.quantity !== undefined) {
      body.stock = body.quantity > 10
        ? "In Stock"
        : body.quantity > 0
        ? "Low Stock"
        : "Out of Stock";
    }

    const product = await ProductModel.findByIdAndUpdate(
      params.id,
      { $set: body },
      { new: true }
    );

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, product });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

// DELETE — product (admin only)
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const product = await ProductModel.findByIdAndUpdate(
      params.id,
      { isActive: false },
      { new: true }
    );

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product deactivated successfully",
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}