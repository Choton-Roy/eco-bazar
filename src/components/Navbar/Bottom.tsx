"use client";
import Link from "next/link";
import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { BiPhoneCall } from "react-icons/bi";
import { MdGridView } from "react-icons/md";

type NavItem = {
  label: string;
  link?: string;
  children?: { label: string; link: string }[];
};

const navItems: NavItem[] = [
  { label: "Home", link: "/" },
  {
    label: "Shop", link: "/innerpage/shop",
    children: [
      { label: "Featured Products", link: "/innerpage/featuredProducts" },
      { label: "Popular Products",  link: "/innerpage/popularProducts"  },
      { label: "Hot Deals",         link: "/innerpage/hotDeals"         },
    ],
  },
  {
    label: "Pages", link: "#",
    children: [
      { label: "Category",      link: "/"             },
      { label: "Wishlist",      link: "/Wishlist"     },
      { label: "Shopping Cart", link: "/shoppingCart" },
    ],
  },
  {
    label: "Blog", link: "/blog",
    children: [
      { label: "News",        link: "/blog"           },
      { label: "Latest News", link: "/innerpage/blog" },
    ],
  },
  {
    label: "About Us", link: "/aboutUs",
    children: [
      { label: "Privacy Policy", link: "/privacypolicy" },
      { label: "Contact Us",     link: "/contactUs"     },
    ],
  },
];

const Bottom = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="bg-[#1a1a1a] xl:px-[100px] px-4">
      <div className="flex items-center justify-between">

        <div className="hidden xl:flex items-center">
          <button className="flex items-center gap-2 bg-[#00B207] hover:bg-[#008a06] text-white text-[13px] font-bold px-5 py-4 transition-colors mr-2">
            <MdGridView className="text-[16px]" />
            All Categories
          </button>
        </div>

        <div className="hidden md:flex items-center flex-1">
          {navItems.map((item, i) => (
            <div key={i} className="relative group"
              onMouseEnter={() => setHovered(item.label)}
              onMouseLeave={() => setHovered(null)}>

              <Link href={item.link ?? "#"}>
                <div className={`flex items-center gap-1.5 px-4 py-4 text-[13px] font-semibold cursor-pointer transition-all duration-200
                  ${hovered === item.label ? "text-[#00B207]" : "text-white/70 hover:text-white"}`}>
                  {item.label}
                  {item.children && (
                    <IoIosArrowDown className={`text-[11px] transition-transform duration-200
                      ${hovered === item.label ? "rotate-180 text-[#00B207]" : ""}`} />
                  )}
                </div>
              </Link>

              <div className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#00B207] rounded-full transition-all duration-200
                ${hovered === item.label ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`} />

              {item.children && (
                <div className="absolute top-full left-0 hidden group-hover:flex flex-col bg-white shadow-2xl rounded-b-2xl border border-[#F0F0F0] z-50 min-w-[200px] overflow-hidden py-2">
                  {item.children.map((ch, j) => (
                    <Link key={j} href={ch.link}
                      className="flex items-center gap-2 px-5 py-2.5 text-[13px] text-[#555] hover:bg-[#F2FFF3] hover:text-[#00B207] transition-all group/item">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00B207] opacity-0 group-hover/item:opacity-100 transition-opacity flex-shrink-0" />
                      {ch.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 py-3">
          <div className="w-8 h-8 rounded-full bg-[#00B207]/20 flex items-center justify-center">
            <BiPhoneCall className="text-[#00B207] text-[16px]" />
          </div>
          <p className="text-white text-[13px] font-bold font-poppins">(219) 555-0114</p>
        </div>
      </div>
    </div>
  );
};

export default Bottom;