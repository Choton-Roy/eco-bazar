"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { FaRegHeart } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import { MdClose } from "react-icons/md";
import ShoppingCardPopup from "../ShoppingCardPopup";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

const suggestions = [
  "Organic Vegetables", "Fresh Fruits", "Dairy & Eggs",
  "Bread & Bakery", "Meat & Fish", "Beverages",
];

const MiddleNavbar = () => {
  const cart       = useSelector((state: RootState) => state.cart.cart);
  const totalPrice = useSelector((state: RootState) => state.cart.totalPrice);

  const [query,       setQuery]       = useState("");
  const [showSuggest, setShowSuggest] = useState(false);
  const [showCart,    setShowCart]    = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = suggestions.filter(s =>
    s.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!inputRef.current?.closest(".search-wrap")?.contains(e.target as Node)) {
        setShowSuggest(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <>
      <div className="bg-white xl:px-[100px] px-4 py-4 flex items-center justify-between gap-6 border-b border-[#F5F5F5]">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
          <Image src="/icons/logo.png" alt="Ecobazar" width={36} height={34}
            className="group-hover:scale-110 transition-transform duration-300" />
          <span className="font-poppins font-black text-[26px] tracking-tight text-[#002603]">
            Eco<span className="text-[#00B207]">bazar</span>
          </span>
        </Link>

        {/* Search */}
        <div className="search-wrap relative flex-1 max-w-[520px]">
          <div className="flex items-center bg-[#F7F7F7] border border-[#E8E8E8] rounded-2xl overflow-hidden h-12 focus-within:border-[#00B207] focus-within:shadow-[0_0_0_3px_rgba(0,178,7,0.08)] transition-all">
            <GoSearch className="text-[#999] text-[18px] ml-4 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => { setQuery(e.target.value); setShowSuggest(true); }}
              onFocus={() => setShowSuggest(true)}
              placeholder="Search for fresh products..."
              className="flex-1 px-3 bg-transparent outline-none text-[14px] text-[#333] placeholder-[#BBB]"
            />
            {query && (
              <button onClick={() => { setQuery(""); setShowSuggest(false); }}
                className="mr-2 text-[#999] hover:text-[#333] transition-colors">
                <MdClose className="text-[18px]" />
              </button>
            )}
            <button className="h-full px-6 bg-[#00B207] hover:bg-[#008a06] text-white text-[13px] font-bold transition-colors flex-shrink-0">
              Search
            </button>
          </div>

          {/* Suggestions */}
          {showSuggest && filtered.length > 0 && (
            <div className="absolute top-14 left-0 right-0 bg-white rounded-2xl shadow-xl border border-[#F0F0F0] z-50 overflow-hidden">
              {filtered.map((s, i) => (
                <button key={i} onClick={() => { setQuery(s); setShowSuggest(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#F2FFF3] text-left transition-colors group">
                  <GoSearch className="text-[#CCC] text-[14px] group-hover:text-[#00B207] transition-colors" />
                  <span className="text-[13px] text-[#555] group-hover:text-[#00B207]">{s}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <Link href="/Wishlist" className="flex flex-col items-center gap-0.5 group">
            <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] group-hover:bg-[#F2FFF3] flex items-center justify-center transition-all">
              <FaRegHeart className="text-[18px] text-[#555] group-hover:text-[#00B207] transition-colors" />
            </div>
            <span className="text-[10px] text-[#999] group-hover:text-[#00B207] transition-colors hidden xl:block">Wishlist</span>
          </Link>

          <div className="w-px h-8 bg-[#F0F0F0]" />

          <button onClick={() => setShowCart(p => !p)} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] group-hover:bg-[#F2FFF3] flex items-center justify-center transition-all">
                <HiOutlineShoppingBag className="text-[20px] text-[#555] group-hover:text-[#00B207] transition-colors" />
              </div>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#00B207] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
                  {cart.length}
                </span>
              )}
            </div>
            <div className="hidden xl:block text-left">
              <p className="text-[11px] text-[#999] leading-none">Shopping Cart</p>
              <p className="text-[14px] font-black text-[#1A1A1A] leading-tight">${totalPrice}</p>
            </div>
          </button>
        </div>
      </div>

      {showCart && <ShoppingCardPopup />}
    </>
  );
};

export default MiddleNavbar;