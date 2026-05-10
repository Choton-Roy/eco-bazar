"use client";
import React, { useState } from "react";
import DynamicPriceTag from "@/components/Home/DynamicPriceTag";
import BlockchainTrace from "@/components/Home/BlockchainTrace";
import GroupBuyWidget from "@/components/Home/GroupBuyWidget";
import AIFreshnessScanner from "@/components/Home/AIFreshnessScanner";
import { MOCK_PRODUCTS } from "@/models/Product.model";

const DemoPage = () => {
  const [selectedProduct, setSelectedProduct] = useState(MOCK_PRODUCTS[0]);

  return (
    <div className="min-h-screen bg-[#F7F7F7] font-poppins">

      {/* Header */}
      <div className="px-4 py-6 sm:px-[100px]"
        style={{ background: "linear-gradient(135deg, #0a3d12 0%, #1a6b24 100%)" }}>
        <p className="text-[#7effa0] text-[11px] font-bold tracking-widest uppercase mb-1">
          University Final Defense
        </p>
        <h1 className="text-white text-[24px] sm:text-[32px] font-black mb-1">
          Eco-Bazar Research Features
        </h1>
        <p className="text-white/60 text-[13px]">
          Multi-Vendor Marketplace — Phase 2 Demo
        </p>
      </div>

      {/* Product Selector */}
      <div className="px-4 sm:px-[100px] py-6">
        <p className="text-[12px] font-bold text-[#555] uppercase tracking-wider mb-3">
          Select a product to demo:
        </p>
        <div className="flex flex-wrap gap-3">
          {MOCK_PRODUCTS.map((p) => (
            <button
              key={p._id}
              onClick={() => setSelectedProduct(p)}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold border transition-all ${
                selectedProduct._id === p._id
                  ? "bg-[#00B207] text-white border-[#00B207]"
                  : "bg-white text-[#555] border-[#E0E0E0] hover:border-[#00B207]"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="px-4 sm:px-[100px] pb-16 grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Feature 1: Dynamic Pricing */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#F0F0F0]">
            <span className="text-[22px]">🏷️</span>
            <div>
              <h2 className="text-[15px] font-black text-[#1A1A1A]">
                Dynamic Pricing Engine
              </h2>
              <p className="text-[11px] text-[#999]">
                Price auto-reduces 5% per day after harvest
              </p>
            </div>
          </div>
          <DynamicPriceTag
            basePrice={selectedProduct.basePrice}
            harvestDate={selectedProduct.harvestDate}
          />
        </div>

        {/* Feature 2: Group Buy */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#F0F0F0]">
            <span className="text-[22px]">👥</span>
            <div>
              <h2 className="text-[15px] font-black text-[#1A1A1A]">
                Community Group Buy
              </h2>
              <p className="text-[11px] text-[#999]">
                5 buyers from same area = 15% OFF + free delivery
              </p>
            </div>
          </div>
          <GroupBuyWidget
            groupBuy={selectedProduct.groupBuy}
            productName={selectedProduct.name}
          />
        </div>

        {/* Feature 3: Blockchain */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#F0F0F0]">
            <span className="text-[22px]">🔗</span>
            <div>
              <h2 className="text-[15px] font-black text-[#1A1A1A]">
                Blockchain Traceability
              </h2>
              <p className="text-[11px] text-[#999]">
                SHA-256 linked hash chain — tap each step
              </p>
            </div>
          </div>
          <BlockchainTrace
            chain={selectedProduct.traceabilityHistory}
            productName={selectedProduct.name}
          />
        </div>

        {/* Feature 4: AI Scanner */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#F0F0F0]">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#F0F0F0]">
            <span className="text-[22px]">🤖</span>
            <div>
              <h2 className="text-[15px] font-black text-[#1A1A1A]">
                AI Freshness Scanner
              </h2>
              <p className="text-[11px] text-[#999]">
                Upload photo → AI analyzes freshness score
              </p>
            </div>
          </div>
          <AIFreshnessScanner />
        </div>

      </div>

      {/* Research Summary */}
      <div className="px-4 sm:px-[100px] pb-16">
        <div className="rounded-2xl p-6 border border-[#C8E6C9]"
          style={{ background: "linear-gradient(135deg, #F0FBF0 0%, #E8F5E9 100%)" }}>
          <h3 className="text-[16px] font-black text-[#1A1A1A] mb-4">
            🎓 Research Contribution Summary
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              {
                icon: "🏷️",
                title: "Dynamic Pricing",
                desc: "Reduces food waste by automatically lowering price as harvest date ages",
              },
              {
                icon: "👥",
                title: "Geo Group Buy",
                desc: "Community-based purchasing logic using area detection for bulk discounts",
              },
              {
                icon: "🔗",
                title: "Blockchain Trace",
                desc: "SHA-256 hash chain ensures supply chain data cannot be tampered",
              },
              {
                icon: "🤖",
                title: "AI Freshness",
                desc: "Computer vision simulation scores product freshness from uploaded photos",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border border-[#E0F2E0]">
                <p className="text-[24px] mb-2">{item.icon}</p>
                <p className="text-[13px] font-bold text-[#1A1A1A] mb-1">{item.title}</p>
                <p className="text-[11px] text-[#666] leading-5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default DemoPage;