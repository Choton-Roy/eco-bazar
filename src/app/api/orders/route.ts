import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import ProductModel from "@/models/Product.model";
import OrderModel from "@/models/Order.model";

// GET — user এর orders
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const customerId = searchParams.get("customerId");

    if (!customerId) {
      return NextResponse.json(
        { message: "customerId required" },
        { status: 400 }
      );
    }

    const orders = await OrderModel.find({ customerId })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ success: true, orders });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}

// POST — নতুন order (Secure Checkout)
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const {
      customerId,
      items,
      deliveryAddress,
      deliveryArea,
      paymentMethod,
      isGroupBuy,
    } = await req.json();

    if (!customerId || !items?.length || !deliveryAddress) {
      return NextResponse.json(
        { message: "customerId, items, deliveryAddress required" },
        { status: 400 }
      );
    }

    // ── Stock Check ── (সবচেয়ে important!)
    const stockErrors: string[] = [];

    for (const item of items) {
      const product = await ProductModel.findById(item.productId);

      if (!product) {
        stockErrors.push(`Product not found: ${item.name}`);
        continue;
      }

      if (!product.isActive) {
        stockErrors.push(`${product.name} is no longer available`);
        continue;
      }

      if (product.quantity < item.quantity) {
        stockErrors.push(
          `${product.name}: only ${product.quantity} ${product.unit} available (you requested ${item.quantity})`
        );
      }
    }

    if (stockErrors.length > 0) {
      return NextResponse.json(
        { message: "Stock error", errors: stockErrors },
        { status: 400 }
      );
    }

    // ── Calculate totals ──
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product  = await ProductModel.findById(item.productId);
      const price    = product!.currentPrice;
      const itemTotal = price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: item.productId,
        vendorId:  product!.vendorId,
        name:      product!.name,
        image:     product!.images[0] || "",
        quantity:  item.quantity,
        unitPrice: price,
        subtotal:  itemTotal,
      });
    }

    // Group buy discount
    const discount    = isGroupBuy ? subtotal * 0.15 : 0;
    const deliveryFee = isGroupBuy || subtotal > 50 ? 0 : 5;
    const total       = subtotal - discount + deliveryFee;

    // ── Create Order ──
    const order = await OrderModel.create({
      customerId,
      items:          orderItems,
      deliveryAddress,
      deliveryArea:   deliveryArea || "",
      isGroupBuy:     isGroupBuy   || false,
      subtotal:       Math.round(subtotal * 100) / 100,
      deliveryFee,
      discount:       Math.round(discount * 100) / 100,
      total:          Math.round(total * 100) / 100,
      paymentMethod:  paymentMethod || "cash_on_delivery",
      paymentStatus:  "unpaid",
      status:         "pending",
    });

    // ── Reduce Stock ──
    for (const item of items) {
      await ProductModel.findByIdAndUpdate(
        item.productId,
        {
          $inc: { quantity: -item.quantity },
          $set: {
            stock: (await ProductModel.findById(item.productId))!.quantity - item.quantity > 10
              ? "In Stock"
              : (await ProductModel.findById(item.productId))!.quantity - item.quantity > 0
              ? "Low Stock"
              : "Out of Stock",
          },
        }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Order placed successfully! 🎉",
        orderId: order._id,
        total:   order.total,
      },
      { status: 201 }
    );

  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}