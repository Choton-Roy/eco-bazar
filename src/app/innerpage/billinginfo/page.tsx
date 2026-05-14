"use client";
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { clearCart } from "@/store/slices/cartSlice";
import Link from "next/link";
import {
  MdLocationOn, MdPhone, MdEmail,
  MdPayment, MdCheckCircle, MdShoppingBag
} from "react-icons/md";

export default function CheckoutPage() {
  const { data: session } = useSession();
  const router   = useRouter();
  const dispatch = useDispatch();

  const cart       = useSelector((state: RootState) => state.cart.cart);
  const totalPrice = useSelector((state: RootState) => state.cart.totalPrice);

  const [form, setForm] = useState({
    fullName:    session?.user?.name || "",
    email:       session?.user?.email || "",
    phone:       "",
    address:     "",
    area:        "",
    city:        "",
    paymentMethod: "cash_on_delivery",
    isGroupBuy:  false,
  });

  const [loading,  setLoading]  = useState(false);
  const [success,  setSuccess]  = useState(false);
  const [orderId,  setOrderId]  = useState("");
  const [error,    setError]    = useState("");

  const deliveryFee = form.isGroupBuy || totalPrice > 50 ? 0 : 5;
  const discount    = form.isGroupBuy ? totalPrice * 0.15 : 0;
  const finalTotal  = totalPrice - discount + deliveryFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session) {
      router.push("/login");
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty!");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const orderItems = cart.map((item: any) => ({
        productId: item._id || item.id,
        name:      item.title || item.name,
        quantity:  item.quantity || 1,
        unitPrice: item.price || item.currentPrice,
      }));

      const res = await fetch("/api/orders", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId:     (session.user as any).id || session.user.email,
          items:          orderItems,
          deliveryAddress: `${form.address}, ${form.area}, ${form.city}`,
          deliveryArea:   form.area,
          paymentMethod:  form.paymentMethod,
          isGroupBuy:     form.isGroupBuy,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Order failed. Please try again.");
        setLoading(false);
        return;
      }

      // Success!
      setOrderId(data.orderId);
      setSuccess(true);
      dispatch(clearCart());

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Success screen
  if (success) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center px-4 font-poppins">
        <div className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-8 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-[#F0FBF0] rounded-full flex items-center justify-center mx-auto mb-4">
            <MdCheckCircle className="text-[#00B207] text-[48px]" />
          </div>
          <h1 className="text-[24px] font-black text-[#1A1A1A] mb-2">Order Placed! 🎉</h1>
          <p className="text-[14px] text-[#999] mb-4">
            Your order has been successfully placed and saved to our database.
          </p>
          <div className="bg-[#F7F7F7] rounded-xl px-4 py-3 mb-6">
            <p className="text-[12px] text-[#999]">Order ID</p>
            <p className="text-[14px] font-bold text-[#1A1A1A] break-all">{orderId}</p>
          </div>
          <div className="space-y-2 mb-6 text-left">
            <div className="flex justify-between text-[13px]">
              <span className="text-[#999]">Subtotal</span>
              <span className="font-semibold">${totalPrice.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[13px]">
                <span className="text-[#999]">Group Buy Discount (15%)</span>
                <span className="font-semibold text-[#00B207]">-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-[13px]">
              <span className="text-[#999]">Delivery Fee</span>
              <span className="font-semibold">{deliveryFee === 0 ? "FREE 🎉" : `$${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between text-[14px] font-black border-t border-[#F0F0F0] pt-2 mt-2">
              <span>Total Paid</span>
              <span className="text-[#00B207]">${finalTotal.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link href="/orderhistory" className="flex-1">
              <button className="w-full bg-[#00B207] hover:bg-[#008a06] text-white font-bold py-3 rounded-xl text-[14px] transition-all">
                View Orders
              </button>
            </Link>
            <Link href="/" className="flex-1">
              <button className="w-full border border-[#E0E0E0] text-[#555] font-bold py-3 rounded-xl text-[14px] hover:bg-[#F5F5F5] transition-all">
                Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] font-poppins py-8 px-4 sm:px-[100px]">
      <h1 className="text-[22px] font-black text-[#1A1A1A] mb-6">Checkout</h1>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Left — Form */}
        <div className="xl:col-span-2 space-y-4">

          {/* Delivery Info */}
          <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0] shadow-sm">
            <h2 className="text-[15px] font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
              <MdLocationOn className="text-[#00B207] text-[20px]" />
              Delivery Information
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Full Name *</label>
                  <input
                    type="text" required value={form.fullName}
                    onChange={e => setForm({ ...form, fullName: e.target.value })}
                    className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Phone *</label>
                  <input
                    type="tel" required value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Email</label>
                  <input
                    type="email" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Area *</label>
                  <input
                    type="text" required value={form.area}
                    onChange={e => setForm({ ...form, area: e.target.value })}
                    placeholder="e.g. Lakshmipur, Mirpur"
                    className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">City *</label>
                  <input
                    type="text" required value={form.city}
                    onChange={e => setForm({ ...form, city: e.target.value })}
                    placeholder="e.g. Dhaka"
                    className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Full Address *</label>
                  <input
                    type="text" required value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })}
                    placeholder="House, Road, Area..."
                    className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-3 block">
                  <MdPayment className="inline mr-1" /> Payment Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { value: "cash_on_delivery", label: "💵 Cash on Delivery" },
                    { value: "mobile_banking",   label: "📱 Mobile Banking"   },
                    { value: "card",             label: "💳 Card Payment"     },
                  ].map(pm => (
                    <label key={pm.value}
                      className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                        form.paymentMethod === pm.value
                          ? "border-[#00B207] bg-[#F0FBF0]"
                          : "border-[#E0E0E0] hover:border-[#00B207]"
                      }`}>
                      <input
                        type="radio" name="payment" value={pm.value}
                        checked={form.paymentMethod === pm.value}
                        onChange={e => setForm({ ...form, paymentMethod: e.target.value })}
                        className="accent-[#00B207]"
                      />
                      <span className="text-[13px] font-semibold">{pm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Group Buy Toggle */}
              <div className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                form.isGroupBuy ? "border-blue-300 bg-blue-50" : "border-[#E0E0E0]"
              }`}>
                <div>
                  <p className="text-[13px] font-bold text-[#1A1A1A]">👥 Join Group Buy</p>
                  <p className="text-[11px] text-[#999]">Get 15% OFF + Free Delivery if 5 buyers from your area</p>
                </div>
                <button type="button"
                  onClick={() => setForm({ ...form, isGroupBuy: !form.isGroupBuy })}
                  className={`w-12 h-6 rounded-full transition-all duration-300 relative ${
                    form.isGroupBuy ? "bg-blue-500" : "bg-[#E0E0E0]"
                  }`}>
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-300 ${
                    form.isGroupBuy ? "left-6" : "left-0.5"
                  }`} />
                </button>
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <p className="text-red-500 text-[12px] font-medium">❌ {error}</p>
                </div>
              )}

              {/* Submit */}
              <button type="submit" disabled={loading}
                className="w-full bg-[#00B207] hover:bg-[#008a06] disabled:bg-[#CCC] text-white font-bold py-4 rounded-xl text-[15px] transition-all">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Placing Order...
                  </span>
                ) : `Place Order — $${finalTotal.toFixed(2)}`}
              </button>
            </form>
          </div>
        </div>

        {/* Right — Order Summary */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0] shadow-sm sticky top-24">
            <h2 className="text-[15px] font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
              <MdShoppingBag className="text-[#00B207] text-[20px]" />
              Order Summary
            </h2>

            {cart.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-[32px] mb-2">🛒</p>
                <p className="text-[13px] text-[#999]">Your cart is empty</p>
                <Link href="/innerpage/shop">
                  <button className="mt-3 text-[#00B207] font-semibold text-[13px] hover:underline">
                    Browse Products →
                  </button>
                </Link>
              </div>
            ) : (
              <>
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {cart.map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0F0F0]">
                        <img src={item.img || item.image || "/images/hot1.png"} alt={item.title}
                          className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-semibold text-[#1A1A1A] truncate">{item.title || item.name}</p>
                        <p className="text-[11px] text-[#999]">Qty: {item.quantity || 1}</p>
                      </div>
                      <p className="text-[13px] font-bold text-[#1A1A1A] flex-shrink-0">
                        ${((item.price || item.currentPrice) * (item.quantity || 1)).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#F0F0F0] pt-3 space-y-2">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#999]">Subtotal</span>
                    <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[13px]">
                      <span className="text-[#999]">Group Buy (15%)</span>
                      <span className="font-semibold text-[#00B207]">-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#999]">Delivery</span>
                    <span className={`font-semibold ${deliveryFee === 0 ? "text-[#00B207]" : ""}`}>
                      {deliveryFee === 0 ? "FREE 🎉" : `$${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-[15px] font-black border-t border-[#F0F0F0] pt-2">
                    <span>Total</span>
                    <span className="text-[#00B207]">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}