import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/mongodb";
import UserModel from "@/models/User.model";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, phone, dateOfBirth, gender } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await UserModel.findOne({ email });
    if (existing) {
      return NextResponse.json(
        { message: "This email is already registered" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await UserModel.create({
      name,
      email,
      password:    hashedPassword,
      phone:       phone       || "",
      dateOfBirth: dateOfBirth || null,
      gender:      gender      || "",
      role:        "customer",
    });

    return NextResponse.json(
      { message: "Account created successfully!" },
      { status: 201 }
    );

  } catch (error) {
    return NextResponse.json(
      { message: "Server error", error: String(error) },
      { status: 500 }
    );
  }
}