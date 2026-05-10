"use client";
import React from "react";
import { MOCK_VENDORS } from "@/models/Vendor.model";
import { MOCK_PRODUCTS } from "@/models/Product.model";
import { MOCK_USERS } from "@/models/User.model";
import { getPricingDetails } from "@/utils/pricingEngine";
import Link from "next/link";
import {
  MdStorefront, MdInventory, MdPeople,
  MdTrendingUp, MdWarning, MdVerified
} from "react-icons/md";

export default function AdminDashboard() {
  const totalRevenue = MOCK_VENDORS.reduce((sum, v) => sum + v.totalSales, 0);
  const pendingVendors = MOCK_VENDORS.filter(v => v.status === "pending").length;

  const stats = [
    {
      label: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      icon: MdTrendingUp,
      color: "text-[#6C63FF]",
      bg: "bg-[#F0F0FF]",
      change: "+18% this month",
    },
    {
      label: "Total Vendors",
      value: MOCK_VENDORS.length,
      icon: MdStorefront,
      color: "text-[#00B207]",
      bg: "bg-[#F0FBF0]",
      change: `${pendingVendors} pending approval`,
    },
    {
      label: "Total Products",
      value: MOCK_PRODUCTS.length,
      icon: MdInventory,
      color: "text-blue-600",
      bg: "bg-blue-50",
      change: "Across all vendors",
    },
    {
      label: "Total Users",
      value: MOCK_USERS.length,
      icon: MdPeople,
      color: "text-orange-500",
      bg: "bg-orange-50",
      change: `${MOCK_USERS.filter(u => u.role === "customer").length} customers`,
    },
  ];

  return (
    <div className="font-poppins space-y-6">

      {/* Title */}
      <div>
        <h1 className="text-[22px] font-black text-[#1A1A1A]">Admin Dashboard</h1>
        <p className="text-[13px] text-[#999] mt-0.5">Full platform overview</p>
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

      {/* Vendor Overview */}
      <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[14px] font-bold text-[#1A1A1A]">🏪 Vendor Overview</h3>
          <Link href="/admin/vendors"
            className="text-[12px] font-semibold text-[#6C63FF] hover:underline">
            Manage all →
          </Link>
        </div>

        <div className="space-y-3">
          {MOCK_VENDORS.map((vendor) => (
            <div key={vendor._id}
              className="flex items-center gap-4 p-3 rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] hover:border-[#6C63FF]/30 transition-all">

              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0F0F0]">
                <img src={vendor.logoUrl} alt={vendor.shopName}
                  className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-[13px] font-bold text-[#1A1A1A] truncate">{vendor.shopName}</p>
                  {vendor.isVerified && (
                    <MdVerified className="text-[#6C63FF] text-[14px] flex-shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-[#999]">
                  {vendor.area}, {vendor.city} • {vendor.totalProducts} products
                </p>
                <div className="flex gap-1 mt-1 flex-wrap">
                  {vendor.certifications.slice(0, 2).map((c, i) => (
                    <span key={i} className="text-[9px] font-bold bg-[#F0FBF0] text-[#00B207] px-2 py-0.5 rounded-full">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-[14px] font-black text-[#1A1A1A]">
                  ${vendor.totalSales.toLocaleString()}
                </p>
                <p className="text-[11px] text-[#999]">Total Sales</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  vendor.status === "approved"
                    ? "bg-[#F0FBF0] text-[#00B207]"
                    : "bg-orange-50 text-orange-500"
                }`}>
                  {vendor.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Products */}
      <div className="bg-white rounded-2xl p-5 border border-[#F0F0F0] shadow-sm">
        <h3 className="text-[14px] font-bold text-[#1A1A1A] mb-4">
          🌿 All Products — Live Freshness Monitor
        </h3>
        <div className="space-y-3">
          {MOCK_PRODUCTS.map((product) => {
            const pricing = getPricingDetails(product.basePrice, product.harvestDate);
            const vendor  = MOCK_VENDORS.find(v => v._id === product.vendorId);
            const isAlert = pricing.daysSinceHarvest >= 4;

            return (
              <div key={product._id}
                className={`flex items-center gap-4 p-3 rounded-xl border transition-all ${
                  isAlert
                    ? "border-orange-200 bg-orange-50"
                    : "border-[#F0F0F0] bg-[#FAFAFA]"
                }`}>

                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={product.images[0]} alt={product.name}
                    className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-[#1A1A1A] truncate">{product.name}</p>
                  <p className="text-[11px] text-[#999]">
                    {vendor?.shopName} • {product.category}
                  </p>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="text-[14px] font-black text-[#1A1A1A]">
                    ${pricing.currentPrice.toFixed(2)}
                  </p>
                  <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded-full ${pricing.freshnessColor}`}>
                    {pricing.freshnessLabel}
                  </span>
                </div>

                {isAlert && (
                  <MdWarning className="text-orange-500 text-[20px] flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}