"use client";
import Link from "next/link";
import React, { useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { MdClose } from "react-icons/md";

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
      { label: "Wishlist",      link: "/Wishlist"     },
      { label: "Shopping Cart", link: "/shoppingCart" },
    ],
  },
  {
    label: "Blog", link: "/blog",
    children: [
      { label: "Latest News", link: "/innerpage/blog" },
    ],
  },
  {
    label: "About Us", link: "/aboutUs",
    children: [
      { label: "Contact Us", link: "/contactUs" },
    ],
  },
];

const MobaileNavbar = () => {
  const [open,     setOpen]     = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);

  return (
    <>
      <button onClick={() => setOpen(true)}
        className="w-10 h-10 rounded-xl bg-[#F7F7F7] flex items-center justify-center hover:bg-[#F2FFF3] transition-all">
        <IoMdMenu className="text-[22px] text-[#333]" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)} />

          <div className="relative z-10 w-[80%] max-w-[320px] h-full bg-white flex flex-col shadow-2xl">

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-[#F0F0F0]"
              style={{ background: "linear-gradient(135deg, #0a3d12 0%, #1a6b24 100%)" }}>
              <span className="text-white font-black text-[18px] tracking-tight">
                Eco<span className="text-[#7effa0]">bazar</span>
              </span>
              <button onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <MdClose className="text-white text-[18px]" />
              </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {navItems.map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between">
                    <Link href={item.link ?? "#"}
                      onClick={() => !item.children && setOpen(false)}
                      className="flex-1 flex items-center gap-3 px-3 py-3 rounded-xl text-[14px] font-semibold text-[#1A1A1A] hover:bg-[#F2FFF3] hover:text-[#00B207] transition-all">
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        onClick={() => setOpenDrop(openDrop === item.label ? null : item.label)}
                        className="w-8 h-8 rounded-xl bg-[#F7F7F7] flex items-center justify-center ml-1">
                        <IoIosArrowDown className={`text-[14px] text-[#555] transition-transform ${openDrop === item.label ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>

                  {openDrop === item.label && item.children && (
                    <div className="ml-4 mt-1 space-y-0.5">
                      {item.children.map((ch, j) => (
                        <Link key={j} href={ch.link}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-[13px] text-[#666] hover:bg-[#F2FFF3] hover:text-[#00B207] transition-all">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00B207] flex-shrink-0" />
                          {ch.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Bottom */}
            <div className="px-4 py-5 border-t border-[#F0F0F0] space-y-3">
              <Link href="/vendor/dashboard"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#00B207] text-white font-bold text-[14px] rounded-xl hover:bg-[#008a06] transition-all">
                🏪 Vendor Panel
              </Link>
              <div className="flex items-center justify-center gap-3 text-[14px]">
                <Link href="/singin" onClick={() => setOpen(false)}
                  className="font-semibold text-[#555] hover:text-[#00B207] transition-colors">Sign Up</Link>
                <span className="text-[#CCC]">/</span>
                <Link href="/login" onClick={() => setOpen(false)}
                  className="font-semibold text-[#555] hover:text-[#00B207] transition-colors">Log In</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobaileNavbar;