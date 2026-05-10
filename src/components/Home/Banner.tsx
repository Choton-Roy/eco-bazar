import Image from "next/image";
import Link from "next/link";
import React from "react";

const Banner = () => {
  return (
    <div className="pl-3 pr-3 mt-16 md:mt-16 sm:pl-[100px] sm:pr-[100px] md:pl-[100px] md:pr-[100px] xl:pl-[100px] xl:pr-[100px] xl:h-[500px] font-poppins flex flex-col md:flex-col xl:flex-row justify-between bg-white gap-4 xl:mt-56">
      {/* Left Main Banner */}
      <div className="py-8 px-8 w-full h-full md:w-full xl:w-full md:h-[300px] xl:h-full relative rounded-xl bg-gradient-to-r from-green-900 via-green-700 to-green-500 flex items-center overflow-hidden shadow-lg">
        {/* Decorative circles */}
        <div className="absolute top-[-40px] right-[10%] w-48 h-48 rounded-full bg-white opacity-5"></div>
        <div className="absolute bottom-[-60px] left-[5%] w-64 h-64 rounded-full bg-white opacity-5"></div>

        <div className="text-white pr-10 sm:pr-12 z-10">
          <span className="inline-block bg-yellow-400 text-green-900 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            🌿 Organic & Fresh
          </span>
          <h1 className="font-bold text-[22px] sm:text-[35px] md:text-[28px] xl:text-[48px] xl:w-[90%] leading-[30px] md:leading-[34px] xl:leading-[58px] mb-3">
            Fresh & Healthy<br className="hidden xl:block" /> Organic Food
          </h1>
          <div className="border-l-[3px] border-green-300 pl-3 mb-5">
            <p className="text-[13px] md:text-[16px] leading-6 text-green-100">
              Sale up to{" "}
              <span className="bg-yellow-400 text-[14px] font-bold text-green-900 px-2 py-0.5 rounded-md">
                30% OFF
              </span>
            </p>
            <p className="mt-1 text-[11px] md:text-[13px] text-green-200">
              Free shipping on all your orders.
            </p>
          </div>
          <Link href="/innerpage/shop">
            <button className="text-[14px] xl:text-[16px] font-semibold bg-white text-green-700 px-5 py-2.5 xl:px-7 xl:py-3.5 rounded-full hover:bg-green-900 hover:text-white border-2 border-white transition-all duration-300 shadow-md cursor-pointer">
              Shop now →
            </button>
          </Link>
        </div>

        <div className="absolute bottom-0 right-[-10%] sm:right-[-5%] md:right-[-3%] xl:right-[-3%]">
          <Image
            src="/images/bimage.png"
            alt="Organic Food"
            width={350}
            height={350}
            className="w-[220px] sm:w-[260px] md:w-[330px] xl:w-[490px] h-auto drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Right Small Banners */}
      <div className="w-full md:w-full xl:w-1/3 xl:h-full flex flex-col md:flex-row xl:flex-col gap-4">
        <div className="relative xl:w-full md:w-1/2 xl:h-1/2 rounded-xl overflow-hidden group shadow-md">
          <Image
            src="/images/banner3.png"
            alt="Summer Sale"
            width={423}
            height={200}
            className="w-full h-[200px] md:h-[238px] xl:h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
          <div className="absolute top-6 left-6 text-black">
            <p className="text-[11px] font-semibold tracking-widest uppercase text-green-800">Summer Sale</p>
            <h3 className="text-[28px] md:text-[36px] font-bold leading-tight">75% OFF</h3>
            <p className="text-[12px] mt-1 text-[#555]">Only Fruit & Vegetable</p>
            <button className="text-[13px] mt-2 font-semibold text-[#00B207] hover:underline">Shop now →</button>
          </div>
        </div>

        <div className="relative md:w-1/2 xl:w-full xl:h-1/2 flex items-center justify-center text-center rounded-xl overflow-hidden group shadow-md">
          <Image
            src="/images/banner2.png"
            alt="Best Deal"
            width={423}
            height={200}
            className="w-full h-[200px] md:h-[238px] xl:h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/30 rounded-xl" />
          <div className="absolute text-white p-4 z-10">
            <p className="text-[11px] font-semibold tracking-widest uppercase opacity-90">Best Deal</p>
            <h2 className="text-[20px] md:text-[26px] xl:text-[22px] font-bold leading-tight mt-1">
              Special Products Deal of the Month
            </h2>
            <Link href="/innerpage/hotDeals">
              <button className="text-[13px] mt-3 font-semibold text-[#00B207] bg-white px-4 py-1.5 rounded-full hover:bg-green-50 transition-all">
                Shop now →
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;