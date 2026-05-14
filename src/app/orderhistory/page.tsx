"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  MdShoppingBag, MdLocalShipping,
  MdCheckCircle, MdPending, MdCancel
} from "react-icons/md";

interface Order {
  _id: string;
  items: {
    name: string;
    image: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }[];
  deliveryAddress: string;
  total: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  status: string;
  paymentMethod: string;
  paymentStatus: string;
  isGroupBuy: boolean;
  createdAt: string;
}

const statusConfig: Record<string, { color: string; icon: any; label: string }> = {
  pending:    { color: "bg-yellow-100 text-yellow-700",  icon: MdPending,       label: "Pending"    },
  confirmed:  { color: "bg-blue-100 text-blue-700",     icon: MdCheckCircle,   label: "Confirmed"  },
  processing: { color: "bg-purple-100 text-purple-700", icon: MdPending,       label: "Processing" },
  shipped:    { color: "bg-indigo-100 text-indigo-700", icon: MdLocalShipping, label: "Shipped"    },
  delivered:  { color: "bg-green-100 text-green-700",   icon: MdCheckCircle,   label: "Delivered"  },
  cancelled:  { color: "bg-red-100 text-red-700",       icon: MdCancel,        label: "Cancelled"  },
};

export default function OrderHistory() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [orders,  setOrders]  = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
    if (status === "authenticated" && (session?.user as any)?.id) {
      fetchOrders();
    }
  }, [status, session]);

  const fetchOrders = async () => {
    try {
      const res  = await fetch(`/api/orders?customerId=${(session?.user as any)?.id}`);
      const data = await res.json();
      setOrders(data.orders || []);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] font-poppins py-8 px-4 sm:px-[100px]">
        <h1 className="text-[22px] font-black text-[#1A1A1A] mb-6">Order History</h1>
        <div className="space-y-4">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-[#F0F0F0] animate-pulse h-32" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] font-poppins py-8 px-4 sm:px-[100px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-black text-[#1A1A1A]">Order History</h1>
          <p className="text-[13px] text-[#999] mt-0.5">{orders.length} total orders</p>
        </div>
        <Link href="/innerpage/shop">
          <button className="flex items-center gap-2 bg-[#00B207] hover:bg-[#008a06] text-white font-bold text-[13px] px-4 py-2.5 rounded-xl transition-all">
            <MdShoppingBag className="text-[16px]" />
            Continue Shopping
          </button>
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-[#F0F0F0] shadow-sm">
          <p className="text-[48px] mb-4">📦</p>
          <h2 className="text-[18px] font-black text-[#1A1A1A] mb-2">No orders yet</h2>
          <p className="text-[13px] text-[#999] mb-6">Start shopping to see your orders here!</p>
          <Link href="/innerpage/shop">
            <button className="bg-[#00B207] hover:bg-[#008a06] text-white font-bold px-6 py-3 rounded-xl text-[14px] transition-all">
              Browse Products →
            </button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const cfg = statusConfig[order.status] || statusConfig.pending;
            const Icon = cfg.icon;

            return (
              <div key={order._id} className="bg-white rounded-2xl p-5 border border-[#F0F0F0] shadow-sm hover:shadow-md transition-shadow">

                {/* Order Header */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#F0F0F0]">
                  <div>
                    <p className="text-[12px] text-[#999]">Order ID</p>
                    <p className="text-[13px] font-bold text-[#1A1A1A] font-mono">
                      #{order._id.slice(-8).toUpperCase()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[12px] text-[#999]">
                      {new Date(order.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric", month: "short", year: "numeric"
                      })}
                    </p>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full mt-1 ${cfg.color}`}>
                      <Icon className="text-[13px]" />
                      {cfg.label}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2 mb-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0F0F0]">
                        <img src={item.image || "/images/hot1.png"} alt={item.name}
                          className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold text-[#1A1A1A] truncate">{item.name}</p>
                        <p className="text-[11px] text-[#999]">Qty: {item.quantity} × ${item.unitPrice}</p>
                      </div>
                      <p className="text-[13px] font-bold text-[#1A1A1A]">${item.subtotal?.toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-[#F0F0F0]">
                  <div className="flex items-center gap-3">
                    <span className={`text-[11px] font-bold px-2 py-1 rounded-full ${
                      order.paymentStatus === "paid"
                        ? "bg-[#F0FBF0] text-[#00B207]"
                        : "bg-orange-50 text-orange-500"
                    }`}>
                      {order.paymentStatus === "paid" ? "✅ Paid" : "⏳ Unpaid"}
                    </span>

                    <span className="text-[11px] text-[#999] capitalize">
                      {order.paymentMethod?.replace("_", " ")}
                    </span>

                    {order.isGroupBuy && (
                      <span className="text-[11px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                        👥 Group Buy
                      </span>
                    )}

                    {order.discount > 0 && (
                      <span className="text-[11px] font-bold bg-[#F0FBF0] text-[#00B207] px-2 py-1 rounded-full">
                        💚 Saved ${order.discount.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-[12px] text-[#999]">Total</p>
                    <p className="text-[18px] font-black text-[#00B207]">${order.total.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}