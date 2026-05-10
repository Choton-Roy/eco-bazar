// ============================================================
// ORDER TYPES — Eco-Bazar Multi-Vendor Marketplace
// ============================================================

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentMethod = "card" | "cash_on_delivery" | "mobile_banking";
export type PaymentStatus = "unpaid" | "paid" | "refunded";

export interface IOrderItem {
  productId: string;
  vendorId: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface IOrder {
  _id: string;
  customerId: string;

  items: IOrderItem[];

  deliveryArea: string;
  deliveryAddress: string;
  gpsLat?: number;
  gpsLng?: number;

  isGroupBuy: boolean;
  groupBuyId?: string;

  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;

  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;

  status: OrderStatus;

  createdAt: Date;
  updatedAt: Date;
}
