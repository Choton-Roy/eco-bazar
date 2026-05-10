"use client";
import React, { useState } from "react";
import { IGroupBuy } from "@/types/product.types";
import { evaluateGroupBuy } from "@/utils/groupBuyEngine";

interface Props {
  groupBuy: IGroupBuy;
  productName: string;
}

const GroupBuyWidget: React.FC<Props> = ({ groupBuy, productName }) => {
  const [userArea, setUserArea] = useState("");
  const [joined, setJoined] = useState(false);
  const [localMembers, setLocalMembers] = useState(groupBuy.currentMembers);

  const status = evaluateGroupBuy(
    { ...groupBuy, currentMembers: localMembers },
    userArea || undefined
  );

  const handleJoin = () => {
    if (!joined) {
      setLocalMembers((prev) => prev + 1);
      setJoined(true);
    }
  };

  if (!groupBuy.isActive) return null;

  return (
    <div className="font-poppins border border-[#E0E0E0] rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 flex items-center gap-2"
        style={{ background: "linear-gradient(90deg, #1565C0 0%, #1976D2 100%)" }}>
        <span className="text-[20px]">👥</span>
        <div>
          <p className="text-white font-bold text-[13px]">Community Group Buy</p>
          <p className="text-white/60 text-[11px]">{productName} — {groupBuy.area}</p>
        </div>
      </div>

      <div className="p-4">
        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[12px] font-semibold text-[#555]">
              {localMembers} / {groupBuy.requiredMembers} buyers joined
            </span>
            <span className="text-[12px] font-bold text-blue-600">
              {status.progressPercent}%
            </span>
          </div>
          <div className="w-full bg-[#E3F2FD] rounded-full h-3">
            <div
              className="h-3 rounded-full transition-all duration-700"
              style={{
                width: `${status.progressPercent}%`,
                background: status.isQualified
                  ? "linear-gradient(90deg, #00B207, #7effa0)"
                  : "linear-gradient(90deg, #1565C0, #42A5F5)",
              }}
            />
          </div>

          {/* Member dots */}
          <div className="flex gap-1.5 mt-2">
            {Array.from({ length: groupBuy.requiredMembers }).map((_, i) => (
              <div
                key={i}
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] transition-all duration-300 ${
                  i < localMembers
                    ? "bg-[#00B207] text-white"
                    : "bg-[#F0F0F0] text-[#CCC]"
                }`}
              >
                {i < localMembers ? "✓" : "?"}
              </div>
            ))}
          </div>
        </div>

        {/* Rewards */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className={`rounded-xl p-3 text-center border transition-all ${status.isQualified ? "bg-[#F0FBF0] border-[#C8E6C9]" : "bg-[#F5F5F5] border-[#E0E0E0]"}`}>
            <p className="text-[20px]">🏷️</p>
            <p className={`text-[16px] font-black ${status.isQualified ? "text-[#00B207]" : "text-[#CCC]"}`}>
              {groupBuy.discountPercent}% OFF
            </p>
            <p className="text-[10px] text-[#999]">Group Discount</p>
          </div>
          <div className={`rounded-xl p-3 text-center border transition-all ${status.freeDelivery ? "bg-[#F0FBF0] border-[#C8E6C9]" : "bg-[#F5F5F5] border-[#E0E0E0]"}`}>
            <p className="text-[20px]">🚚</p>
            <p className={`text-[16px] font-black ${status.freeDelivery ? "text-[#00B207]" : "text-[#CCC]"}`}>
              FREE
            </p>
            <p className="text-[10px] text-[#999]">Delivery</p>
          </div>
        </div>

        {/* Status message */}
        <div className={`rounded-xl px-3 py-2 mb-4 text-[12px] font-medium ${status.badgeColor}`}>
          {status.message}
        </div>

        {/* Area input */}
        {!joined && (
          <div className="mb-3">
            <label className="text-[11px] font-semibold text-[#555] mb-1 block">
              Your Area (to check eligibility)
            </label>
            <input
              type="text"
              value={userArea}
              onChange={(e) => setUserArea(e.target.value)}
              placeholder="e.g. Lakshmipur, Mirpur..."
              className="w-full border border-[#E0E0E0] rounded-xl px-3 py-2 text-[13px] outline-none focus:border-[#00B207] transition-colors"
            />
          </div>
        )}

        {/* Join button */}
        <button
          onClick={handleJoin}
          disabled={joined}
          className={`w-full py-3 rounded-xl font-bold text-[14px] transition-all duration-300 ${
            joined
              ? "bg-[#F0FBF0] text-[#00B207] border border-[#C8E6C9] cursor-default"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg active:scale-95"
          }`}
        >
          {joined ? "✅ You have joined this Group Buy!" : "👥 Join Group Buy"}
        </button>

        {/* Expiry */}
        <p className="text-[10px] text-[#999] text-center mt-2">
          ⏰ Offer expires: {new Date(groupBuy.expiresAt).toLocaleDateString("en-GB", {
            day: "numeric", month: "short", year: "numeric"
          })}
        </p>
      </div>
    </div>
  );
};

export default GroupBuyWidget;