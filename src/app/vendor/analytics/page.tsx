"use client";
import React from "react";
import { MOCK_VENDORS } from "@/models/Vendor.model";
import { MOCK_PRODUCTS } from "@/models/Product.model";
import { getPricingDetails } from "@/utils/pricingEngine";

const vendor   = MOCK_VENDORS[0];
const products = MOCK_PRODUCTS.filter(p => p.vendorId === vendor._id);

const weeklyData = [
  { day: "Mon", sales: 8,  revenue: 220 },
  { day: "Tue", sales: 12, revenue: 340 },
  { day: "Wed", sales: 6,  revenue: 180 },
  { day: "Thu", sales: 15, revenue: 420 },
  { day: "Fri", sales: 20, revenue: 560 },
  { day: "Sat", sales: 18, revenue: 510 },
  { day: "Sun", sales: 10, revenue: 290 },
];

const maxRevenue = Math.max(...weeklyData.map(d => d.revenue));

export default function VendorAnalytics() {
  return (
    <div className="font-poppins space-y-6">

      <div>
        <h1 className="text-[22px] font-black text-[#1A1A1A]">Analytics</h1>
        <p className="text-[13px] text-[#999] mt-0.5">Your store performance this week</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "This Week Revenue", value: "$2,520", change: "↑ 18%", color: "text-[#00B207]" },
          { label: "Orders",            value: "89",     change: "↑ 7%",  color: "text-blue-600" },
          { label: "Avg Order Value",   value: "$28.3",  change: "↑ 4%",  color: "text-purple-600" },
          { label: "Repeat Customers",  value: "64%",    change: "↑ 11%", color: "text-orange-500" },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 border border-[#F0F0F0] shadow-sm">
            <p className="text-[12px] text-[#999] mb-1">{s.label}</p>
            <p className="text-[22px] font-black text-[#1A1A1A]">{s.value}</p>
            <p className={`text-[12px] font-bold mt-1 ${s.color}`}>{s.change} vs last week</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0] shadow-sm">
        <h3 className="text-[14px] font-bold text-[#1A1A1A] mb-5">
          📊 Weekly Revenue Chart
        </h3>
        <div className="flex items-end gap-3 h-40">
          {weeklyData.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <p className="text-[10px] font-bold text-[#00B207]">${d.revenue}</p>
              <div className="w-full rounded-t-lg transition-all duration-700 hover:opacity-80"
                style={{
                  height: `${(d.revenue / maxRevenue) * 130}px`,
                  background: "linear-gradient(180deg, #00B207 0%, #7effa0 100%)",
                }} />
              <p className="text-[11px] text-[#999] font-medium">{d.day}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Product performance */}
      <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0] shadow-sm">
        <h3 className="text-[14px] font-bold text-[#1A1A1A] mb-4">
          🌿 Product Performance
        </h3>
        <div className="space-y-3">
          {products.map((p) => {
            const pricing = getPricingDetails(p.basePrice, p.harvestDate);
            const revenueShare = Math.floor(Math.random() * 40) + 20;
            return (
              <div key={p._id} className="space-y-1">
                <div className="flex justify-between text-[12px]">
                  <span className="font-semibold text-[#1A1A1A]">{p.name}</span>
                  <span className="font-bold text-[#00B207]">{revenueShare}% revenue share</span>
                </div>
                <div className="w-full bg-[#F0F0F0] rounded-full h-2">
                  <div className="h-2 rounded-full bg-gradient-to-r from-[#00B207] to-[#7effa0] transition-all duration-700"
                    style={{ width: `${revenueShare}%` }} />
                </div>
                <p className="text-[10px] text-[#999]">
                  Current: ${pricing.currentPrice.toFixed(2)} •
                  Score: {pricing.freshnessScore}/100 •
                  {pricing.freshnessLabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carbon Score */}
      <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0] shadow-sm">
        <h3 className="text-[14px] font-bold text-[#1A1A1A] mb-3">
          🌍 Eco Carbon Score
        </h3>
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 flex-shrink-0">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="32" fill="none" stroke="#F0F0F0" strokeWidth="8" />
              <circle cx="40" cy="40" r="32" fill="none" stroke="#00B207" strokeWidth="8"
                strokeDasharray={`${(vendor.carbonScore / 100) * 201} 201`}
                strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-[16px] font-black text-[#1A1A1A]">{vendor.carbonScore}</p>
            </div>
          </div>
          <div>
            <p className="text-[14px] font-bold text-[#00B207]">Excellent Eco Rating!</p>
            <p className="text-[12px] text-[#999] mt-1 leading-5">
              Your farm scores <strong>{vendor.carbonScore}/100</strong> on sustainability.
              You are in the top 15% of eco-friendly vendors on Eco-Bazar.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}