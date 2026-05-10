"use client";
import React, { useState } from "react";
import { MOCK_PRODUCTS } from "@/models/Product.model";
import { MOCK_VENDORS } from "@/models/Vendor.model";
import { getPricingDetails } from "@/utils/pricingEngine";
import { MdAdd, MdEdit, MdDelete, MdVerified } from "react-icons/md";

const vendor   = MOCK_VENDORS[0];
const products = MOCK_PRODUCTS.filter(p => p.vendorId === vendor._id);

export default function VendorProducts() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({
    name: "", category: "Vegetables", basePrice: "",
    quantity: "", unit: "kg", harvestDate: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.basePrice && form.harvestDate) {
      setSubmitted(true);
      setShowForm(false);
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <div className="font-poppins space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-black text-[#1A1A1A]">My Products</h1>
          <p className="text-[13px] text-[#999] mt-0.5">
            Manage your listings — {products.length} active products
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-[#00B207] hover:bg-[#008a06] text-white font-bold text-[13px] px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95">
          <MdAdd className="text-[18px]" />
          Add Product
        </button>
      </div>

      {/* Success message */}
      {submitted && (
        <div className="bg-[#F0FBF0] border border-[#C8E6C9] rounded-xl px-4 py-3 flex items-center gap-3">
          <span className="text-[22px]">🎉</span>
          <p className="text-[13px] font-semibold text-[#2C742F]">
            Product submitted for admin review!
          </p>
        </div>
      )}

      {/* Add Product Form */}
      {showForm && (
        <div className="bg-white rounded-2xl p-5 border border-[#E0E0E0] shadow-sm">
          <h3 className="text-[15px] font-bold text-[#1A1A1A] mb-4">
            🌿 Add New Product
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Product Name", key: "name", type: "text", placeholder: "e.g. Organic Tomatoes" },
              { label: "Base Price ($)", key: "basePrice", type: "number", placeholder: "e.g. 25" },
              { label: "Quantity", key: "quantity", type: "number", placeholder: "e.g. 100" },
              { label: "Harvest Date", key: "harvestDate", type: "date", placeholder: "" },
            ].map((field) => (
              <div key={field.key}>
                <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1 block">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors"
                />
              </div>
            ))}

            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1 block">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors bg-white">
                {["Vegetables","Fruits","Meat & Fish","Bread & Bakery","Dairy & Eggs","Beverages"].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1 block">
                Unit
              </label>
              <select
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2.5 text-[13px] outline-none focus:border-[#00B207] transition-colors bg-white">
                {["kg","piece","dozen","liter","pack"].map(u => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-3 mt-5">
            <button onClick={handleSubmit}
              className="flex-1 bg-[#00B207] hover:bg-[#008a06] text-white font-bold py-3 rounded-xl text-[14px] transition-all">
              Submit for Review
            </button>
            <button onClick={() => setShowForm(false)}
              className="px-6 border border-[#E0E0E0] rounded-xl text-[13px] font-semibold text-[#555] hover:bg-[#F5F5F5] transition-all">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Products list */}
      <div className="space-y-3">
        {products.map((product) => {
          const pricing = getPricingDetails(product.basePrice, product.harvestDate);
          return (
            <div key={product._id}
              className="bg-white rounded-2xl p-4 border border-[#F0F0F0] shadow-sm flex gap-4 items-center hover:shadow-md transition-shadow">

              <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[#F0F0F0]">
                <img src={product.images[0]} alt={product.name}
                  className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-[14px] font-bold text-[#1A1A1A]">{product.name}</p>
                  {product.certifications.map((c, i) => (
                    <span key={i} className="flex items-center gap-0.5 text-[10px] text-[#00B207] font-bold">
                      <MdVerified className="text-[12px]" />{c}
                    </span>
                  ))}
                </div>
                <p className="text-[12px] text-[#999] mt-0.5">
                  {product.category} • SKU: {product.sku} • Stock: {product.quantity} {product.unit}
                </p>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className={`text-[10px] font-bold text-white px-2 py-0.5 rounded-full ${pricing.freshnessColor}`}>
                    {pricing.freshnessLabel}
                  </span>
                  <span className="text-[11px] text-[#999]">
                    Day {pricing.daysSinceHarvest} since harvest
                  </span>
                  {product.groupBuy.isActive && (
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                      👥 Group Buy Active
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-[16px] font-black text-[#1A1A1A]">
                  ${pricing.currentPrice.toFixed(2)}
                </p>
                {pricing.discountPercent > 0 && (
                  <p className="text-[11px] text-[#999] line-through">
                    ${product.basePrice}
                  </p>
                )}
                <p className="text-[10px] text-red-500 font-semibold">
                  -{pricing.discountPercent}% auto
                </p>
              </div>

              <div className="flex flex-col gap-2 flex-shrink-0">
                <button className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 flex items-center justify-center transition-all">
                  <MdEdit className="text-[16px]" />
                </button>
                <button className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center transition-all">
                  <MdDelete className="text-[16px]" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}