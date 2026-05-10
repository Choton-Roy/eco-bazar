"use client";
import Link from "next/link";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { MdLocalShipping } from "react-icons/md";

const TopNabar = () => {
  const [activeDrop, setActiveDrop] = useState<string | null>(null);

  return (
    <div className="w-full bg-[#1a1a1a] text-white text-[12px] font-poppins">
      <div className="xl:px-[100px] px-4 py-2 flex items-center justify-between">

        {/* Left — promo */}
        <div className="flex items-center gap-2 text-white/60">
          <MdLocalShipping className="text-[#00B207] text-[15px] flex-shrink-0" />
          <span>Free delivery on orders over <strong className="text-white">$50</strong></span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Lang */}
          <div className="relative">
            <button onClick={() => setActiveDrop(activeDrop === "lang" ? null : "lang")}
              className="flex items-center gap-1 text-white/60 hover:text-white transition-colors">
              EN <IoIosArrowDown className={`text-[10px] transition-transform ${activeDrop === "lang" ? "rotate-180" : ""}`} />
            </button>
            {activeDrop === "lang" && (
              <div className="absolute top-7 right-0 bg-white text-[#333] rounded-xl shadow-xl border border-[#F0F0F0] overflow-hidden z-50 min-w-[80px]">
                <p className="px-4 py-2 hover:bg-[#F2FFF3] hover:text-[#00B207] cursor-pointer transition-colors">English</p>
                <p className="px-4 py-2 hover:bg-[#F2FFF3] hover:text-[#00B207] cursor-pointer transition-colors">বাংলা</p>
              </div>
            )}
          </div>

          <span className="text-white/20">|</span>

          {/* Currency */}
          <div className="relative">
            <button onClick={() => setActiveDrop(activeDrop === "usd" ? null : "usd")}
              className="flex items-center gap-1 text-white/60 hover:text-white transition-colors">
              USD <IoIosArrowDown className={`text-[10px] transition-transform ${activeDrop === "usd" ? "rotate-180" : ""}`} />
            </button>
            {activeDrop === "usd" && (
              <div className="absolute top-7 right-0 bg-white text-[#333] rounded-xl shadow-xl border border-[#F0F0F0] overflow-hidden z-50 min-w-[80px]">
                <p className="px-4 py-2 hover:bg-[#F2FFF3] hover:text-[#00B207] cursor-pointer transition-colors">USD</p>
                <p className="px-4 py-2 hover:bg-[#F2FFF3] hover:text-[#00B207] cursor-pointer transition-colors">BDT</p>
              </div>
            )}
          </div>

          <span className="text-white/20">|</span>

          <div className="flex items-center gap-2">
            <Link href="/singin" className="text-white/60 hover:text-[#00B207] transition-colors font-medium">Sign Up</Link>
            <span className="text-white/20">/</span>
            <Link href="/login" className="text-white/60 hover:text-[#00B207] transition-colors font-medium">Log In</Link>
          </div>

          <span className="text-white/20">|</span>

          <Link href="/vendor/dashboard"
            className="flex items-center gap-1.5 bg-[#00B207] hover:bg-[#008a06] text-white text-[11px] font-bold px-3 py-1 rounded-full transition-all">
            🏪 Vendor Panel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopNabar;