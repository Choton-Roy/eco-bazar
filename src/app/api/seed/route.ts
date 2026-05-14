import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import ProductModel from "@/models/Product.model";
import UserModel from "@/models/User.model";

const now    = new Date();
const daysAgo = (d: number) => new Date(now.getTime() - d * 86_400_000);

export async function GET() {
  try {
    await connectDB();

    // Admin user থেকে vendorId নাও
    const admin = await UserModel.findOne({ email: "chotonshil88@gmail.com" });
    if (!admin) {
      return NextResponse.json(
        { message: "Admin not found. Call /api/make-admin first!" },
        { status: 404 }
      );
    }

    // পুরনো seed data মুছো
    await ProductModel.deleteMany({ vendorId: admin._id });

    const products = [
      {
        vendorId:    admin._id,
        name:        "Organic Chinese Vegetables",
        slug:        "organic-chinese-vegetables-" + Date.now(),
        description: "Farm-fresh organic Chinese vegetables, harvested this week.",
        category:    "Vegetables",
        images:      ["/images/hot1.png"],
        basePrice:   28,
        currentPrice: 25.20,
        quantity:    120,
        unit:        "kg",
        harvestDate: daysAgo(2),
        expiryDate:  daysAgo(-5),
        carbonScore: 91,
        certifications: ["USDA Organic", "Non-GMO"],
        stock:       "In Stock",
        rating:      5,
        reviews:     128,
        isActive:    true,
      },
      {
        vendorId:    admin._id,
        name:        "Fresh Green Lettuce",
        slug:        "fresh-green-lettuce-" + Date.now(),
        description: "Crisp, tender green lettuce. Harvested 4 days ago.",
        category:    "Vegetables",
        images:      ["/images/hot3.png"],
        basePrice:   12,
        currentPrice: 9.60,
        quantity:    25,
        unit:        "piece",
        harvestDate: daysAgo(4),
        expiryDate:  daysAgo(-3),
        carbonScore: 85,
        certifications: ["Organic BD"],
        stock:       "Low Stock",
        rating:      4,
        reviews:     74,
        isActive:    true,
      },
      {
        vendorId:    admin._id,
        name:        "Hill-Tract Mangoes",
        slug:        "hill-tract-mangoes-" + Date.now(),
        description: "Sweet Himsagar mangoes from Rangamati orchards.",
        category:    "Fruits",
        images:      ["/images/hot5.png"],
        basePrice:   45,
        currentPrice: 42.75,
        quantity:    200,
        unit:        "dozen",
        harvestDate: daysAgo(1),
        expiryDate:  daysAgo(-7),
        carbonScore: 78,
        certifications: ["Fair Trade", "Organic BD"],
        stock:       "In Stock",
        rating:      5,
        reviews:     212,
        isActive:    true,
      },
      {
        vendorId:    admin._id,
        name:        "Fresh Farm Eggs",
        slug:        "fresh-farm-eggs-" + Date.now(),
        description: "Free-range farm eggs, collected daily.",
        category:    "Dairy & Eggs",
        images:      ["/images/hot4.png"],
        basePrice:   8,
        currentPrice: 8,
        quantity:    500,
        unit:        "dozen",
        harvestDate: daysAgo(0),
        expiryDate:  daysAgo(-14),
        carbonScore: 70,
        certifications: ["Free Range"],
        stock:       "In Stock",
        rating:      5,
        reviews:     89,
        isActive:    true,
      },
      {
        vendorId:    admin._id,
        name:        "Organic Red Tomatoes",
        slug:        "organic-red-tomatoes-" + Date.now(),
        description: "Juicy organic tomatoes grown without pesticides.",
        category:    "Vegetables",
        images:      ["/images/hot2.png"],
        basePrice:   15,
        currentPrice: 13.50,
        quantity:    80,
        unit:        "kg",
        harvestDate: daysAgo(2),
        expiryDate:  daysAgo(-4),
        carbonScore: 88,
        certifications: ["USDA Organic"],
        stock:       "In Stock",
        rating:      4,
        reviews:     156,
        isActive:    true,
      },
    ];

    await ProductModel.insertMany(products);

    return NextResponse.json({
      success: true,
      message: `✅ ${products.length} products seeded to MongoDB!`,
      count:   products.length,
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}