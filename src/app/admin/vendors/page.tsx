"use client";
import React, { useState } from "react";
import { MOCK_VENDORS } from "@/models/Vendor.model";
import { MOCK_PRODUCTS } from "@/models/Product.model";
import { IVendor } from "@/types/vendor.types";
import {
  MdVerified, MdBlock, MdCheckCircle,
  MdSearch, MdStar
} from "react-icons/md";

export default function AdminVendors() {
  const [vendors,  setVendors]  = useState<IVendor[]>(MOCK_VENDORS);
  const [query,    setQuery]    = useState("");
  const [filter,   setFilter]   = useState<"all" | "approved" | "pending" | "suspended">("all");
  const [selected, setSelected] = useState<IVendor | null>(null);

  const filtered = vendors.filter(v => {
    const matchQuery  = v.shopName.toLowerCase().includes(query.toLowerCase()) ||
                        v.area.toLowerCase().includes(query.toLowerCase());
    const matchFilter = filter === "all" || v.status === filter;
    return matchQuery && matchFilter;
  });

  const updateStatus = (id: string, status: IVendor["status"]) => {
    setVendors(prev => prev.map(v => v._id === id ? { ...v, status } : v));
    if (selected?._id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  return (
    <div className="font-poppins space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-[22px] font-black text-[#1A1A1A]">Vendor Management</h1>
        <p className="text-[13px] text-[#999] mt-0.5">
          Approve, suspend or review all vendors
        </p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center flex-1 bg-white border border-[#E0E0E0] rounded-2xl overflow-hidden px-4 gap-2">
          <MdSearch className="text-[#999] text-[20px] flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search vendors by name or area..."
            className="flex-1 py-3 outline-none text-[13px] text-[#333] placeholder-[#BBB]"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {(["all", "approved", "pending", "suspended"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-[12px] font-bold capitalize transition-all border ${
                filter === f
                  ? "bg-[#6C63FF] text-white border-[#6C63FF]"
                  : "bg-white text-[#555] border-[#E0E0E0] hover:border-[#6C63FF]"
              }`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Vendor list */}
        <div className="space-y-3">
          {filtered.map((vendor) => {
            const productCount = MOCK_PRODUCTS.filter(p => p.vendorId === vendor._id).length;
            const isSelected   = selected?._id === vendor._id;

            return (
              <div key={vendor._id}
                onClick={() => setSelected(isSelected ? null : vendor)}
                className={`bg-white rounded-2xl p-4 border cursor-pointer transition-all shadow-sm hover:shadow-md ${
                  isSelected ? "border-[#6C63FF] shadow-[0_0_0_3px_rgba(108,99,255,0.1)]" : "border-[#F0F0F0]"
                }`}>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0F0F0]">
                    <img src={vendor.logoUrl} alt={vendor.shopName}
                      className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[14px] font-bold text-[#1A1A1A] truncate">{vendor.shopName}</p>
                      {vendor.isVerified && <MdVerified className="text-[#6C63FF] text-[14px] flex-shrink-0" />}
                    </div>
                    <p className="text-[11px] text-[#999]">
                      {vendor.area}, {vendor.city} • {productCount} products
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <MdStar className="text-yellow-400 text-[12px]" />
                      <span className="text-[11px] font-semibold text-[#555]">{vendor.averageRating}</span>
                      <span className="text-[11px] text-[#999] ml-2">Carbon: {vendor.carbonScore}/100 🌿</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                      vendor.status === "approved"  ? "bg-[#F0FBF0] text-[#00B207]"    :
                      vendor.status === "pending"   ? "bg-orange-50 text-orange-500"   :
                                                      "bg-red-50 text-red-500"
                    }`}>
                      {vendor.status}
                    </span>
                    <p className="text-[12px] font-black text-[#1A1A1A]">
                      ${vendor.totalSales.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 mt-3 pt-3 border-t border-[#F0F0F0]">
                  <button
                    onClick={e => { e.stopPropagation(); updateStatus(vendor._id, "approved"); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[12px] font-bold transition-all ${
                      vendor.status === "approved"
                        ? "bg-[#F0FBF0] text-[#00B207] border border-[#C8E6C9]"
                        : "bg-[#F7F7F7] text-[#555] hover:bg-[#F0FBF0] hover:text-[#00B207]"
                    }`}>
                    <MdCheckCircle className="text-[15px]" />
                    Approve
                  </button>
                  <button
                    onClick={e => { e.stopPropagation(); updateStatus(vendor._id, "suspended"); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[12px] font-bold transition-all ${
                      vendor.status === "suspended"
                        ? "bg-red-50 text-red-500 border border-red-200"
                        : "bg-[#F7F7F7] text-[#555] hover:bg-red-50 hover:text-red-500"
                    }`}>
                    <MdBlock className="text-[15px]" />
                    Suspend
                  </button>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="bg-white rounded-2xl p-8 text-center border border-[#F0F0F0]">
              <p className="text-[32px] mb-2">🔍</p>
              <p className="text-[14px] font-bold text-[#1A1A1A]">No vendors found</p>
              <p className="text-[12px] text-[#999] mt-1">Try a different search or filter</p>
            </div>
          )}
        </div>

        {/* Vendor Detail Panel */}
        <div>
          {selected ? (
            <div className="bg-white rounded-2xl border border-[#F0F0F0] shadow-sm overflow-hidden sticky top-24">
              {/* Banner */}
              <div className="h-24 relative overflow-hidden">
                <img src={selected.bannerUrl} alt="banner"
                  className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              <div className="px-5 pb-5">
                {/* Logo + name */}
                <div className="flex items-end gap-3 -mt-6 mb-4">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md flex-shrink-0">
                    <img src={selected.logoUrl} alt={selected.shopName}
                      className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-[15px] font-black text-[#1A1A1A]">{selected.shopName}</p>
                      {selected.isVerified && <MdVerified className="text-[#6C63FF] text-[16px]" />}
                    </div>
                    <p className="text-[11px] text-[#999]">{selected.area}, {selected.city}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[12px] text-[#666] leading-5 mb-4">{selected.description}</p>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { label: "Sales",    value: `$${selected.totalSales.toLocaleString()}` },
                    { label: "Rating",   value: `${selected.averageRating} ⭐`             },
                    { label: "Carbon",   value: `${selected.carbonScore}/100`              },
                  ].map((s, i) => (
                    <div key={i} className="bg-[#F7F7F7] rounded-xl p-3 text-center">
                      <p className="text-[14px] font-black text-[#1A1A1A]">{s.value}</p>
                      <p className="text-[10px] text-[#999]">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Certifications */}
                <div className="mb-4">
                  <p className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-2">Certifications</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.certifications.map((c, i) => (
                      <span key={i} className="text-[10px] font-bold bg-[#F0FBF0] text-[#00B207] border border-[#C8E6C9] px-2 py-1 rounded-full">
                        ✅ {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status badge */}
                <div className={`text-center py-2 rounded-xl text-[12px] font-bold mb-4 ${
                  selected.status === "approved"  ? "bg-[#F0FBF0] text-[#00B207]"  :
                  selected.status === "pending"   ? "bg-orange-50 text-orange-500" :
                                                    "bg-red-50 text-red-500"
                }`}>
                  Current Status: {selected.status.toUpperCase()}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button onClick={() => updateStatus(selected._id, "approved")}
                    className="flex-1 py-3 bg-[#00B207] hover:bg-[#008a06] text-white font-bold text-[13px] rounded-xl transition-all flex items-center justify-center gap-1.5">
                    <MdCheckCircle className="text-[16px]" /> Approve
                  </button>
                  <button onClick={() => updateStatus(selected._id, "suspended")}
                    className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white font-bold text-[13px] rounded-xl transition-all flex items-center justify-center gap-1.5">
                    <MdBlock className="text-[16px]" /> Suspend
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center border border-[#F0F0F0] shadow-sm">
              <p className="text-[40px] mb-3">👆</p>
              <p className="text-[14px] font-bold text-[#1A1A1A]">Select a vendor</p>
              <p className="text-[12px] text-[#999] mt-1">Click any vendor card to see full details and manage their account</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}