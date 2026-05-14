import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import UserModel from "@/models/User.model";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const user = await UserModel.findOneAndUpdate(
      { email: "chotonshil88@gmail.com" },
      { role: "admin" },
      { new: true }
    );

    if (!user) {
      return NextResponse.json(
        { message: "User not found — login with Google first, then call this API!" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `✅ ${user.email} is now ADMIN!`,
      role: user.role,
    });

  } catch (error) {
    return NextResponse.json(
      { error: String(error) },
      { status: 500 }
    );
  }
}
