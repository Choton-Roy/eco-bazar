"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MdDashboard, MdInventory, MdBarChart,
  MdStorefront, MdLogout, MdMenu, MdClose
} from "react-icons/md";

const navItems = [
  { href: "/vendor/dashboard", icon: MdDashboard,  label: "Dashboard"  },
  { href: "/vendor/products",  icon: MdInventory,  label: "My Products" },
  { href: "/vendor/analytics", icon: MdBarChart,   label: "Analytics"  },
];

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  const pathname  = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F7F7] font-poppins flex">

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-300
        ${open ? "w-60" : "w-0 xl:w-60"} overflow-hidden`}
        style={{ background: "linear-gradient(180deg, #0a3d12 0%, #1a6b24 100%)" }}>

        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/10 flex items-center gap-3">
          <MdStorefront className="text-[#7effa0] text-[28px] flex-shrink-0" />
          <div>
            <p className="text-white font-black text-[15px] leading-tight">Eco-Bazar</p>
            <p className="text-[#7effa0] text-[10px] font-semibold uppercase tracking-wider">Vendor Panel</p>
          </div>
        </div>

        {/* Vendor info */}
        <div className="px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#7effa0] flex items-center justify-center text-[#0a3d12] font-black text-[16px]">
              R
            </div>
            <div>
              <p className="text-white font-bold text-[13px]">Rahim Organic Farm</p>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7effa0]"></span>
                <span className="text-[#7effa0] text-[10px] font-medium">Approved Vendor</span>
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-semibold transition-all duration-200
                  ${active
                    ? "bg-white/20 text-white"
                    : "text-white/60 hover:bg-white/10 hover:text-white"}`}>
                <Icon className="text-[20px] flex-shrink-0" />
                {label}
                {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#7effa0]" />}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-white/10">
          <Link href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-white/10 hover:text-white text-[13px] font-semibold transition-all">
            <MdLogout className="text-[20px]" />
            Back to Store
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 xl:ml-60 flex flex-col min-h-screen">
        {/* Top bar */}
        <div className="bg-white border-b border-[#F0F0F0] px-4 xl:px-8 py-4 flex items-center justify-between sticky top-0 z-30">
          <button onClick={() => setOpen(!open)} className="xl:hidden text-[#555]">
            {open ? <MdClose className="text-[24px]" /> : <MdMenu className="text-[24px]" />}
          </button>
          <div className="hidden xl:block">
            <p className="text-[13px] text-[#999]">Welcome back,</p>
            <p className="text-[15px] font-bold text-[#1A1A1A]">Rahim Organic Farm 👋</p>
          </div>
          <div className="flex items-center gap-2 bg-[#F0FBF0] border border-[#C8E6C9] px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#00B207] animate-pulse"></span>
            <span className="text-[12px] font-bold text-[#00B207]">Store Live</span>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-4 xl:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}