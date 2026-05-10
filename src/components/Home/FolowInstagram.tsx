"use client";
import Image from "next/image";
import React, { useState } from "react";
import { CiInstagram } from "react-icons/ci";

const instagramImage = [
  { img: "/images/Instagram Post 4.png" },
  { img: "/images/Instagram Post2.png" },
  { img: "/images/Instagram Post3.png" },
  { img: "/images/Instagram Post1.png" },
  { img: "/images/Instagram Post2.png" },
  { img: "/images/Instagram Post 4.png" },
  { img: "/images/Instagram Post1.png" },
];

const FolowInstagram = () => {
  const [isHoverIndex, setIsHoverIndex] = useState<number | null>(null);

  return (
    <div className="pl-3 pr-3 sm:pl-[100px] sm:pr-[100px] xl:pl-[100px] xl:pr-[100px] pb-12 pt-4 font-poppins">
      <p className="text-center text-[#00B207] text-[13px] font-semibold uppercase tracking-wider mb-1">
        @ecobazar
      </p>
      <h2 className="text-[20px] xl:text-[32px] font-bold leading-10 mb-6 text-center text-[#1A1A1A]">
        Follow us on Instagram
      </h2>
      <div className="w-full overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        <div className="flex items-center gap-3 w-max">
          {instagramImage.map((image, index) => (
            <div
              className="relative w-[180px] h-[180px] xl:w-[200px] xl:h-[200px] rounded-xl overflow-hidden cursor-pointer"
              key={index}
              onMouseEnter={() => setIsHoverIndex(index)}
              onMouseLeave={() => setIsHoverIndex(null)}
            >
              <Image
                src={image.img}
                alt={`Instagram post ${index + 1}`}
                fill
                className={`object-cover transition-transform duration-500 ${
                  isHoverIndex === index ? "scale-110" : "scale-100"
                }`}
              />
              <div
                className={`absolute inset-0 bg-black/40 rounded-xl transition-opacity duration-300 ${
                  isHoverIndex === index ? "opacity-100" : "opacity-0"
                }`}
              />
              {isHoverIndex === index && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <CiInstagram className="text-white text-4xl mb-1" />
                  <span className="text-white text-[11px] font-medium">View Post</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FolowInstagram;