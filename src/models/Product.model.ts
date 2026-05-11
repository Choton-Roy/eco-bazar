import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProductDocument extends Document {
  vendorId: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  category: string;
  images: string[];
  basePrice: number;
  currentPrice: number;
  stock: "In Stock" | "Low Stock" | "Out of Stock";
  quantity: number;
  unit: string;
  harvestDate: Date;
  expiryDate: Date;
  carbonScore: number;
  certifications: string[];
  rating: number;
  reviews: number;
  isActive: boolean;
  groupBuy: {
    isActive: boolean;
    area: string;
    currentMembers: number;
    requiredMembers: number;
    discountPercent: number;
    freeDelivery: boolean;
    expiresAt: Date;
  };
  traceabilityHistory: {
    step: string;
    timestamp: Date;
    location: string;
    handledBy: string;
    notes?: string;
    hash: string;
    previousHash: string;
  }[];
}

const ProductSchema = new Schema<IProductDocument>(
  {
    vendorId:    { type: Schema.Types.ObjectId, ref: "Vendor", required: true },
    name:        { type: String, required: true, trim: true },
    slug:        { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    category:    { type: String, required: true },
    images:      [{ type: String }],
    basePrice:   { type: Number, required: true, min: 0 },
    currentPrice:{ type: Number, required: true, min: 0 },
    stock:       {
      type: String,
      enum: ["In Stock", "Low Stock", "Out of Stock"],
      default: "In Stock",
    },
    quantity:    { type: Number, default: 0 },
    unit:        { type: String, default: "kg" },
    harvestDate: { type: Date, required: true },
    expiryDate:  { type: Date, required: true },
    carbonScore: { type: Number, min: 0, max: 100, default: 50 },
    certifications: [{ type: String }],
    rating:      { type: Number, min: 0, max: 5, default: 0 },
    reviews:     { type: Number, default: 0 },
    isActive:    { type: Boolean, default: true },
    groupBuy: {
      isActive:        { type: Boolean, default: false },
      area:            { type: String, default: "" },
      currentMembers:  { type: Number, default: 0 },
      requiredMembers: { type: Number, default: 5 },
      discountPercent: { type: Number, default: 15 },
      freeDelivery:    { type: Boolean, default: false },
      expiresAt:       { type: Date },
    },
    traceabilityHistory: [{
      step:         { type: String },
      timestamp:    { type: Date },
      location:     { type: String },
      handledBy:    { type: String },
      notes:        { type: String },
      hash:         { type: String },
      previousHash: { type: String },
    }],
  },
  { timestamps: true }
);

ProductSchema.index({ vendorId: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ slug: 1 });

const ProductModel: Model<IProductDocument> =
  mongoose.models.Product ||
  mongoose.model<IProductDocument>("Product", ProductSchema);

export default ProductModel;