"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { FaRegHeart } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import { MdClose, MdPerson, MdLogout, MdDashboard } from "react-icons/md";
import ShoppingCardPopup from "../ShoppingCardPopup";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useSession, signOut } from "next-auth/react";

const suggestions = [
  "Organic Vegetables", "Fresh Fruits", "Dairy & Eggs",
  "Bread & Bakery", "Meat & Fish", "Beverages",
];

const MiddleNavbar = () => {
  const cart       = useSelector((state: RootState) => state.cart.cart);
  const totalPrice = useSelector((state: RootState) => state.cart.totalPrice);
  const { data: session } = useSession();

  const [query,        setQuery]        = useState("");
  const [showSuggest,  setShowSuggest]  = useState(false);
  const [showCart,     setShowCart]     = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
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
                  <GoSearch className="text-[#CCC] text-[14px] group-hover:text-[#00B207]" />
                  <span className="text-[13px] text-[#555] group-hover:text-[#00B207]">{s}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-4 flex-shrink-0">

          {/* Wishlist */}
          <Link href="/Wishlist" className="flex flex-col items-center gap-0.5 group">
            <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] group-hover:bg-[#F2FFF3] flex items-center justify-center transition-all">
              <FaRegHeart className="text-[18px] text-[#555] group-hover:text-[#00B207] transition-colors" />
            </div>
            <span className="text-[10px] text-[#999] group-hover:text-[#00B207] hidden xl:block">Wishlist</span>
          </Link>

          <div className="w-px h-8 bg-[#F0F0F0]" />

          {/* Cart */}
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

          <div className="w-px h-8 bg-[#F0F0F0]" />

          {/* User Avatar / Login */}
          {session ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(p => !p)}
                className="flex items-center gap-2 group"
              >
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#F0FBF0] border-2 border-[#C8E6C9] flex items-center justify-center flex-shrink-0">
                  {session.user?.image ? (
                    <img src={session.user.image} alt="avatar"
                      className="w-full h-full object-cover" />
                  ) : (
                    <MdPerson className="text-[#00B207] text-[22px]" />
                  )}
                </div>
                <div className="hidden xl:block text-left">
                  <p className="text-[11px] text-[#999] leading-none">Hello,</p>
                  <p className="text-[13px] font-bold text-[#1A1A1A] leading-tight truncate max-w-[80px]">
                    {session.user?.name?.split(" ")[0]}
                  </p>
                </div>
              </button>

              {/* User Dropdown */}
              {showUserMenu && (
                <div className="absolute top-14 right-0 bg-white rounded-2xl shadow-xl border border-[#F0F0F0] z-50 min-w-[180px] overflow-hidden py-2">
                  <div className="px-4 py-2 border-b border-[#F0F0F0]">
                    <p className="text-[12px] font-bold text-[#1A1A1A] truncate">{session.user?.name}</p>
                    <p className="text-[10px] text-[#999] truncate">{session.user?.email}</p>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full mt-1 inline-block ${
                      (session.user as any)?.role === "admin"
                        ? "bg-purple-100 text-purple-600"
                        : (session.user as any)?.role === "vendor"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-green-100 text-green-600"
                    }`}>
                      {(session.user as any)?.role?.toUpperCase() || "CUSTOMER"}
                    </span>
                  </div>

                  {/* Dashboard link based on role */}
                  {(session.user as any)?.role === "admin" && (
                    <Link href="/admin/dashboard"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-[13px] text-[#555] hover:bg-[#F2FFF3] hover:text-[#00B207] transition-all">
                      <MdDashboard className="text-[16px]" /> Admin Panel
                    </Link>
                  )}
                  {(session.user as any)?.role === "vendor" && (
                    <Link href="/vendor/dashboard"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-[13px] text-[#555] hover:bg-[#F2FFF3] hover:text-[#00B207] transition-all">
                      <MdDashboard className="text-[16px]" /> Vendor Panel
                    </Link>
                  )}

                  <button
                    onClick={() => { signOut({ callbackUrl: "/" }); setShowUserMenu(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-all">
                    <MdLogout className="text-[16px]" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login"
              className="flex items-center gap-2 bg-[#00B207] hover:bg-[#008a06] text-white font-bold text-[13px] px-4 py-2.5 rounded-xl transition-all">
              <MdPerson className="text-[16px]" />
              <span className="hidden xl:block">Sign In</span>
            </Link>
          )}
        </div>
      </div>

      {showCart && <ShoppingCardPopup />}
    </>
  );
};

export default MiddleNavbar;