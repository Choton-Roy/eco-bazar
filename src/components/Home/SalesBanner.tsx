import Image from "next/image";
import React from "react";
import Link from "next/link";

const SalesBanner = () => {
  return (
    <div className="pl-3 pr-3 sm:pl-[100px] sm:pr-[100px] xl:pl-[100px] xl:pr-[100px] py-6 font-poppins">
      <div className="relative rounded-2xl overflow-hidden shadow-lg group">
        <Image
          src="/images/sales-banner.webp"
          alt="Sales Banner"
          width={1320}
          height={358}
          className="w-full h-[160px] sm:h-[240px] md:h-[280px] xl:h-[358px] object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent" />

        <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-12 md:pr-16 xl:pr-20">
          <div className="text-right max-w-[200px] sm:max-w-xs md:max-w-sm">
            <p className="text-white/80 text-[11px] sm:text-[14px] font-semibold tracking-widest uppercase mb-1">
              Summer Sale
            </p>
            <h1 className="font-bold leading-tight">
              <span className="text-orange-400 text-[32px] sm:text-[52px] md:text-[64px] xl:text-[72px]">37%</span>
              <span className="text-white text-[24px] sm:text-[40px] md:text-[50px] xl:text-[56px]"> OFF</span>
            </h1>
            <p className="text-white/70 text-[10px] sm:text-[13px] mt-1 leading-5">
              Free Shipping + 30-day money-back guarantee.
            </p>
            <Link href="./innerpage/featuredProducts">
              <button className="mt-3 sm:mt-4 bg-[#00B207] hover:bg-green-600 text-white font-semibold py-2 px-5 sm:py-2.5 sm:px-7 rounded-full text-[12px] sm:text-[15px] transition-all duration-300 shadow-md">
                Shop Now →
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesBanner;