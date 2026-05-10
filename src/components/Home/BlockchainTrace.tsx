"use client";
import React, { useState } from "react";
import { ITraceStep } from "@/types/product.types";
import { verifyChain } from "@/utils/blockchainHash";

interface Props {
  chain: ITraceStep[];
  productName: string;
}

const stepIcons: Record<string, string> = {
  Harvesting:     "🌿",
  "Quality Check": "🔬",
  Packaging:      "📦",
  Dispatch:       "🚚",
  Delivered:      "✅",
};

const BlockchainTrace: React.FC<Props> = ({ chain, productName }) => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const { isValid, report } = verifyChain(chain);

  return (
    <div className="font-poppins bg-white border border-[#E0E0E0] rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#F0F0F0]"
        style={{ background: "linear-gradient(90deg, #0a3d12 0%, #1a6b24 100%)" }}>
        <div className="flex items-center gap-2">
          <span className="text-[20px]">🔗</span>
          <div>
            <p className="text-white font-bold text-[13px]">Blockchain Traceability</p>
            <p className="text-white/60 text-[11px]">{productName}</p>
          </div>
        </div>
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${isValid ? "bg-[#7effa0] text-[#0a3d12]" : "bg-red-400 text-white"}`}>
          {isValid ? "✅ Verified" : "❌ Tampered"}
        </div>
      </div>

      {/* Chain Steps */}
      <div className="p-4">
        {chain.map((step, index) => (
          <div key={index} className="relative">
            {/* Connector line */}
            {index < chain.length - 1 && (
              <div className="absolute left-[19px] top-[40px] w-0.5 h-[calc(100%-8px)] bg-[#E0F2E0] z-0" />
            )}

            <div
              className={`relative z-10 flex gap-3 mb-3 cursor-pointer group`}
              onClick={() => setExpanded(expanded === index ? null : index)}
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-full bg-[#F0FBF0] border-2 border-[#00B207] flex items-center justify-center flex-shrink-0 text-[18px] group-hover:bg-[#00B207] transition-all">
                {stepIcons[step.step]}
              </div>

              {/* Content */}
              <div className="flex-1 bg-[#FAFAFA] border border-[#F0F0F0] rounded-xl p-3 hover:border-[#00B207] transition-all">
                <div className="flex items-center justify-between">
                  <p className="text-[13px] font-bold text-[#1A1A1A]">{step.step}</p>
                  <span className="text-[10px] text-[#999]">
                    {new Date(step.timestamp).toLocaleDateString("en-GB", {
                      day: "numeric", month: "short", year: "numeric"
                    })}
                  </span>
                </div>
                <p className="text-[11px] text-[#666] mt-0.5">📍 {step.location}</p>
                <p className="text-[11px] text-[#666]">👤 {step.handledBy}</p>

                {/* Expanded details */}
                {expanded === index && (
                  <div className="mt-3 pt-3 border-t border-[#E0E0E0]">
                    {step.notes && (
                      <p className="text-[11px] text-[#555] mb-2 bg-[#F5F5F5] rounded-lg p-2">
                        📝 {step.notes}
                      </p>
                    )}
                    <div className="space-y-1">
                      <p className="text-[10px] text-[#999] font-mono break-all">
                        <span className="text-[#00B207] font-bold">Hash: </span>
                        {step.hash.slice(0, 32)}...
                      </p>
                      <p className="text-[10px] text-[#999] font-mono break-all">
                        <span className="text-[#666] font-bold">Prev: </span>
                        {step.previousHash.slice(0, 32)}...
                      </p>
                    </div>
                    <p className="text-[10px] mt-1 font-bold text-[#00B207]">
                      {report[index]}
                    </p>
                  </div>
                )}

                {/* Click hint */}
                <p className="text-[10px] text-[#CCC] mt-1">
                  {expanded === index ? "▲ hide details" : "▼ tap for hash details"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-[#F7FFF7] border-t border-[#E0F2E0]">
        <p className="text-[11px] text-[#666] text-center">
          🔒 Each step is cryptographically linked — tampering any step invalidates the entire chain
        </p>
      </div>
    </div>
  );
};

export default BlockchainTrace;