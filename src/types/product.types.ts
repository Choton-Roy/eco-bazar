export type ProductCategory =
  | "Vegetables"
  | "Fruits"
  | "Meat & Fish"
  | "Bread & Bakery"
  | "Dairy & Eggs"
  | "Beauty & Health"
  | "Beverages"
  | "Organic";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface ITraceStep {
  step: "Harvesting" | "Quality Check" | "Packaging" | "Dispatch" | "Delivered";
  timestamp: Date;
  location: string;
  handledBy: string;
  notes?: string;
  hash: string;
  previousHash: string;
}

export interface IGroupBuy {
  isActive: boolean;
  area: string;
  currentMembers: number;
  requiredMembers: number;
  discountPercent: number;
  freeDelivery: boolean;
  expiresAt: Date;
}

export interface IProduct {
  _id: string;
  vendorId: string;
  name: string;
  slug: string;
  description: string;
  category: ProductCategory;
  tags: string[];
  images: string[];
  thumbnails: string[];
  basePrice: number;
  currentPrice: number;
  oldPrice?: number;
  sale?: string;
  stock: StockStatus;
  quantity: number;
  unit: string;
  harvestDate: Date;
  expiryDate: Date;
  carbonScore: number;
  certifications: string[];
  traceabilityHistory: ITraceStep[];
  groupBuy: IGroupBuy;
  brand: string;
  sku: string;
  rating: number;
  reviews: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProductCard {
  _id: string;
  vendorId: string;
  name: string;
  slug: string;
  category: ProductCategory;
  images: string[];
  basePrice: number;
  currentPrice: number;
  oldPrice?: number;
  sale?: string;
  stock: StockStatus;
  rating: number;
  reviews: number;
  harvestDate: Date;
  carbonScore: number;
  groupBuy: IGroupBuy;
}