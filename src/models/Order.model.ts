import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOrderDocument extends Document {
  customerId: mongoose.Types.ObjectId;
  items: {
    productId: mongoose.Types.ObjectId;
    vendorId: mongoose.Types.ObjectId;
    name: string;
    image: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }[];
  deliveryAddress: string;
  deliveryArea: string;
  isGroupBuy: boolean;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: "card" | "cash_on_delivery" | "mobile_banking";
  paymentStatus: "unpaid" | "paid" | "refunded";
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
}

const OrderSchema = new Schema<IOrderDocument>(
  {
    customerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: [{
      productId: { type: Schema.Types.ObjectId, ref: "Product" },
      vendorId:  { type: Schema.Types.ObjectId, ref: "Vendor"  },
      name:      { type: String },
      image:     { type: String },
      quantity:  { type: Number },
      unitPrice: { type: Number },
      subtotal:  { type: Number },
    }],
    deliveryAddress: { type: String, required: true },
    deliveryArea:    { type: String, required: true },
    isGroupBuy:      { type: Boolean, default: false },
    subtotal:        { type: Number, required: true },
    deliveryFee:     { type: Number, default: 0 },
    discount:        { type: Number, default: 0 },
    total:           { type: Number, required: true },
    paymentMethod:   {
      type: String,
      enum: ["card", "cash_on_delivery", "mobile_banking"],
      default: "cash_on_delivery",
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "refunded"],
      default: "unpaid",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const OrderModel: Model<IOrderDocument> =
  mongoose.models.Order ||
  mongoose.model<IOrderDocument>("Order", OrderSchema);

export default OrderModel;