// ============================================================
// VENDOR TYPES — Eco-Bazar Multi-Vendor Marketplace
// ============================================================

export type VendorStatus = "pending" | "approved" | "suspended";
export type UserRole = "customer" | "vendor" | "admin";

// ----------------------------------------------------------
// USER / VENDOR
// ----------------------------------------------------------
export interface IUser {
  _id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IVendor {
  _id: string;
  userId: string;

  // Business info
  shopName: string;
  shopSlug: string;
  description: string;
  logoUrl?: string;
  bannerUrl?: string;

  // Location
  address: string;
  area: string;
  city: string;
  gpsLat?: number;
  gpsLng?: number;

  // Trust & compliance
  status: VendorStatus;
  isVerified: boolean;
  certifications: string[];
  carbonScore: number;

  // Analytics
  totalSales: number;
  totalProducts: number;
  averageRating: number;

  createdAt: Date;
  updatedAt: Date;
}

export type PublicVendor = IVendor & {
  user: Pick<IUser, "_id" | "name" | "email" | "avatar">;
};