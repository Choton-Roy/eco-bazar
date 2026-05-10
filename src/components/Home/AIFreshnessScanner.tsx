"use client";
import React, { useState, useRef } from "react";

type ScanState = "idle" | "scanning" | "done";

interface ScanResult {
  score: number;
  label: string;
  color: string;
  details: string[];
  recommendation: string;
}

const AIFreshnessScanner: React.FC = () => {
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setResult(null);
    setScanState("idle");
  };

  const handleScan = () => {
    if (!preview) return;
    setScanState("scanning");

    // Simulate AI analysis (3 seconds)
    setTimeout(() => {
      const score = Math.floor(Math.random() * 35) + 65; // 65-100
      setScanState("done");
      setResult(generateResult(score));
    }, 3000);
  };

  const generateResult = (score: number): ScanResult => {
    if (score >= 90) return {
      score,
      label: "Excellent — Just Harvested",
      color: "text-emerald-600",
      details: [
        "✅ Color uniformity: Excellent",
        "✅ Surface texture: Fresh & firm",
        "✅ No visible decay detected",
        "✅ Optimal moisture level",
      ],
      recommendation: "Perfect for immediate consumption or storing up to 7 days.",
    };
    if (score >= 75) return {
      score,
      label: "Good — Fresh",
      color: "text-green-600",
      details: [
        "✅ Color: Good",
        "✅ Texture: Firm",
        "⚠️ Minor surface variation detected",
        "✅ Moisture level acceptable",
      ],
      recommendation: "Good quality. Best consumed within 3-4 days.",
    };
    return {
      score,
      label: "Fair — Use Soon",
      color: "text-yellow-600",
      details: [
        "⚠️ Color slightly faded",
        "⚠️ Texture softening detected",
        "⚠️ Consume soon",
        "✅ Still safe to eat",
      ],
      recommendation: "Discounted price applied. Consume within 1-2 days.",
    };
  };

  return (
    <div className="font-poppins border border-[#E0E0E0] rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 flex items-center gap-2"
        style={{ background: "linear-gradient(90deg, #4A148C 0%, #7B1FA2 100%)" }}>
        <span className="text-[22px]">🤖</span>
        <div>
          <p className="text-white font-bold text-[13px]">AI Freshness Scanner</p>
          <p className="text-white/60 text-[11px]">Upload a photo to analyze freshness</p>
        </div>
      </div>

      <div className="p-4">
        {/* Upload area */}
        <div
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-[#E0E0E0] rounded-xl p-6 text-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all mb-4"
        >
          {preview ? (
            <img src={preview} alt="preview" className="w-full h-40 object-contain rounded-lg" />
          ) : (
            <>
              <p className="text-[32px] mb-2">📸</p>
              <p className="text-[13px] font-semibold text-[#555]">Click to upload product photo</p>
              <p className="text-[11px] text-[#999] mt-1">JPG, PNG supported</p>
            </>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

        {/* Scan button */}
        {preview && scanState !== "done" && (
          <button
            onClick={handleScan}
            disabled={scanState === "scanning"}
            className={`w-full py-3 rounded-xl font-bold text-[14px] text-white transition-all mb-4 ${
              scanState === "scanning"
                ? "bg-purple-400 cursor-wait"
                : "bg-purple-600 hover:bg-purple-700 active:scale-95"
            }`}
          >
            {scanState === "scanning" ? (
              <span className="flex items-center justify-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Analyzing with AI...
              </span>
            ) : (
              "🔍 Scan Freshness"
            )}
          </button>
        )}

        {/* Scanning animation */}
        {scanState === "scanning" && (
          <div className="bg-purple-50 rounded-xl p-4 mb-4">
            {["Detecting color patterns...", "Analyzing surface texture...", "Checking moisture indicators...", "Generating freshness score..."].map((step, i) => (
              <div key={i} className="flex items-center gap-2 py-1.5">
                <span className="inline-block w-3 h-3 border-2 border-purple-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                <span className="text-[12px] text-purple-700">{step}</span>
              </div>
            ))}
          </div>
        )}

        {/* Result */}
        {scanState === "done" && result && (
          <div className="space-y-3">
            {/* Score */}
            <div className="bg-[#FAFAFA] border border-[#F0F0F0] rounded-xl p-4 text-center">
              <p className="text-[12px] text-[#999] mb-1">AI Freshness Score</p>
              <p className={`text-[48px] font-black ${result.color}`}>{result.score}</p>
              <p className={`text-[13px] font-bold ${result.color}`}>{result.label}</p>

              {/* Score bar */}
              <div className="w-full bg-[#F0F0F0] rounded-full h-2.5 mt-3">
                <div
                  className="h-2.5 rounded-full bg-gradient-to-r from-purple-500 to-purple-300 transition-all duration-1000"
                  style={{ width: `${result.score}%` }}
                />
              </div>
            </div>

            {/* Details */}
            <div className="bg-[#FAFAFA] rounded-xl p-3 space-y-1.5">
              {result.details.map((d, i) => (
                <p key={i} className="text-[12px] text-[#555]">{d}</p>
              ))}
            </div>

            {/* Recommendation */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl px-3 py-2">
              <p className="text-[12px] text-purple-700 font-medium">
                💡 {result.recommendation}
              </p>
            </div>

            {/* Scan again */}
            <button
              onClick={() => { setPreview(null); setResult(null); setScanState("idle"); }}
              className="w-full py-2.5 rounded-xl border border-[#E0E0E0] text-[13px] font-semibold text-[#555] hover:bg-[#F5F5F5] transition-all"
            >
              🔄 Scan Another Product
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIFreshnessScanner;