"use client";
import React from "react";
import { MOCK_VENDORS } from "@/models/Vendor.model";
import { getPricingDetails } from "@/utils/pricingEngine";
import Link from "next/link";
import {
  MdTrendingUp, MdInventory, MdStar,
  MdLocalShipping, MdWarning, MdVerified
} from "react-icons/md";
import { useState, useEffect } from "react";

const vendor = MOCK_VENDORS[0];

export default function VendorDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const stats = [
    {
      label: "Total Sales",
      value: `$${vendor.totalSales.toLocaleString()}`,
      icon: MdTrendingUp,
      color: "text-[#00B207]",
      bg: "bg-[#F0FBF0]",
      change: "+12% this month",
    },
    {
      label: "Total Products",
      value: products.length || vendor.totalProducts,
      icon: MdInventory,
      color: "text-blue-600",
      bg: "bg-blue-50",
      change: `${products.length} in MongoDB`,
    },
    {
      label: "Avg Rating",
      value: vendor.averageRating,
      icon: MdStar,
      color: "text-yellow-500",
      bg: "bg-yellow-50",
      change: "Based on reviews",
    },
    {
      label: "Carbon Score",
      value: `${vendor.carbonScore}/100`,
      icon: MdLocalShipping,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      change: "Eco-friendly ✅",
    },
  ];

  return (
    <div className="font-poppins space-y-6">
      <div>
        <h1 className="text-[22px] font-black text-[#1A1A1A]">Dashboard</h1>
        <p className="text-[13px] text-[#999] mt-0.5">Overview of your store performance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 border border-[#F0F0F0] shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-xl ${s.bg} ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="text-[22px]" />
            </div>
            <p className="text-[22px] font-black text-[#1A1A1A]">{s.value}</p>
            <p className="text-[12px] text-[#999] mt-0.5">{s.label}</p>
            <p className={`text-[11px] font-semibold mt-1 ${s.color}`}>{s.change}</p>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0]">
        <h3 className="text-[14px] font-bold text-[#1A1A1A] mb-3">🏅 Your Certifications</h3>
        <div className="flex flex-wrap gap-2">
          {vendor.certifications.map((cert, i) => (
            <span key={i} className="bg-[#F0FBF0] border border-[#C8E6C9] text-[#2C742F] text-[12px] font-bold px-3 py-1.5 rounded-full">
              ✅ {cert}
            </span>
          ))}
        </div>
      </div>

      {/* Products from MongoDB */}
      <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[14px] font-bold text-[#1A1A1A]">
            🌿 Products — Live from MongoDB
          </h3>
          <Link href="/vendor/products"
            className="text-[12px] font-semibold text-[#00B207] hover:underline">
            Manage all →
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1,2,3].map(i => (
              <div key={i} className="h-16 bg-[#F5F5F5] rounded-xl animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-[32px] mb-2">📦</p>
            <p className="text-[14px] font-bold text-[#1A1A1A]">No products yet</p>
            <p className="text-[12px] text-[#999] mt-1">
              Go to{" "}
              <a href="/api/seed" className="text-[#00B207] font-semibold hover:underline">
                /api/seed
              </a>{" "}
              to add sample products
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {products.slice(0, 5).map((product: any) => {
              const pricing = getPricingDetails(product.basePrice, new Date(product.harvestDate));
              const isAlert = pricing.daysSinceHarvest >= 4;

              return (
                <div key={product._id}
                  className={`flex items-center gap-4 p-3 rounded-xl border transition-all ${
                    isAlert ? "border-orange-200 bg-orange-50" : "border-[#F0F0F0] bg-[#FAFAFA]"
                  }`}>
                  <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0F0F0]">
                    <img src={product.images?.[0] || "/images/hot1.png"} alt={product.name}
                      className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-bold text-[#1A1A1A] truncate">{product.name}</p>
                    <p className="text-[11px] text-[#999]">{product.category} • {product.unit} • Stock: {product.quantity}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[14px] font-black text-[#1A1A1A]">${pricing.currentPrice.toFixed(2)}</p>
                    <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded-full ${pricing.freshnessColor}`}>
                      {pricing.freshnessLabel}
                    </span>
                  </div>
                  {isAlert && <MdWarning className="text-orange-500 text-[20px] flex-shrink-0" />}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}