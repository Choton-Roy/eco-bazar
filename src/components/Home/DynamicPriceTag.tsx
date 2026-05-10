"use client";
import React from "react";
import { getPricingDetails } from "@/utils/pricingEngine";

interface Props {
  basePrice: number;
  harvestDate: Date;
}

const DynamicPriceTag: React.FC<Props> = ({ basePrice, harvestDate }) => {
  const pricing = getPricingDetails(basePrice, harvestDate);

  return (
    <div className="font-poppins">
      {/* Freshness Badge */}
      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white mb-2 ${pricing.freshnessColor}`}>
        <span>{pricing.freshnessLabel}</span>
      </div>

      {/* Price Row */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[22px] font-black text-[#1A1A1A]">
          ${pricing.currentPrice.toFixed(2)}
        </span>
        {pricing.discountPercent > 0 && (
          <>
            <span className="text-[14px] text-[#999] line-through">
              ${pricing.basePrice.toFixed(2)}
            </span>
            <span className="bg-red-100 text-red-600 text-[11px] font-bold px-2 py-0.5 rounded-full">
              -{pricing.discountPercent}% OFF
            </span>
          </>
        )}
      </div>

      {/* Days info */}
      <p className="text-[12px] text-[#999] mt-1">
        {pricing.daysSinceHarvest === 0
          ? "Harvested today — maximum freshness!"
          : `Harvested ${pricing.daysSinceHarvest} day${pricing.daysSinceHarvest > 1 ? "s" : ""} ago — price auto-reduced to prevent waste`}
      </p>

      {/* Freshness Score Bar */}
      <div className="mt-3">
        <div className="flex justify-between items-center mb-1">
          <span className="text-[11px] font-semibold text-[#555]">Freshness Score</span>
          <span className="text-[11px] font-bold text-[#00B207]">{pricing.freshnessScore}/100</span>
        </div>
        <div className="w-full bg-[#F0F0F0] rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${pricing.freshnessColor}`}
            style={{ width: `${pricing.freshnessScore}%` }}
          />
        </div>
      </div>

      {/* Savings callout */}
      {pricing.discountAmount > 0 && (
        <div className="mt-3 bg-[#F0FBF0] border border-[#C8E6C9] rounded-xl px-3 py-2 flex items-center gap-2">
          <span className="text-[18px]">💚</span>
          <p className="text-[12px] text-[#2C742F] font-medium">
            You save <strong>${pricing.discountAmount.toFixed(2)}</strong> — price reduced to prevent food waste!
          </p>
        </div>
      )}
    </div>
  );
};

export default DynamicPriceTag;
