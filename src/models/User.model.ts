import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUserDocument extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;
  role: "customer" | "vendor" | "admin";
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUserDocument>(
  {
    name:     { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, select: false }, // Security-র জন্য পাসওয়ার্ড ডিফল্টভাবে দেখাবে না
    image:    { type: String, default: "" },
    role:     {
      type: String,
      enum: ["customer", "vendor", "admin"],
      default: "customer",
    },
  },
  { timestamps: true }
);

// Password যেন ফ্রন্টএন্ডে ভুল করে না যায়, তাই এটি সরিয়ে ফেলা হয়
UserSchema.set("toJSON", {
  transform: (_doc, ret) => {
    delete ret.password;
    return ret;
  },
});

const UserModel: Model<IUserDocument> =
  mongoose.models.User ||
  mongoose.model<IUserDocument>("User", UserSchema);

export default UserModel;