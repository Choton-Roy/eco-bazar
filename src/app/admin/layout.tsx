"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MdDashboard, MdStorefront, MdPeople,
  MdInventory, MdLogout, MdMenu, MdClose,
  MdNotifications, MdAdminPanelSettings
} from "react-icons/md";

const navItems = [
  { href: "/admin/dashboard", icon: MdDashboard,        label: "Dashboard"    },
  { href: "/admin/vendors",   icon: MdStorefront,       label: "All Vendors"  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <html lang="en">
      <body>
        <div className="min-h-screen font-poppins flex" style={{ background: "#F0F4FF" }}>

          {/* Sidebar */}
          <aside className={`fixed top-0 left-0 h-full z-50 flex flex-col transition-all duration-300
            ${open ? "w-64" : "w-0 xl:w-64"} overflow-hidden flex-shrink-0`}
            style={{ background: "linear-gradient(180deg, #0d0d2b 0%, #1a1a4e 60%, #2d2d7a 100%)" }}>

            {/* Logo */}
            <div className="px-6 py-6 flex items-center gap-3 border-b border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#6C63FF] flex items-center justify-center flex-shrink-0">
                <MdAdminPanelSettings className="text-white text-[22px]" />
              </div>
              <div>
                <p className="text-white font-black text-[16px] leading-tight">Eco-Bazar</p>
                <p className="text-[#A78BFA] text-[10px] font-bold uppercase tracking-widest">Admin Panel</p>
              </div>
            </div>

            {/* Admin info */}
            <div className="px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#6C63FF] flex items-center justify-center text-white font-black text-[18px] flex-shrink-0 shadow-lg">
                  A
                </div>
                <div>
                  <p className="text-white font-bold text-[13px]">Super Admin</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-pulse"></span>
                    <span className="text-[#A78BFA] text-[10px] font-semibold">Full Access</span>
                  </div>
                </div>
              </div>

              {/* Mini stats */}
              <div className="grid grid-cols-2 gap-2 mt-4">
                {[
                  { label: "Vendors",  value: "2"   },
                  { label: "Products", value: "52"  },
                ].map((s, i) => (
                  <div key={i} className="bg-white/10 rounded-xl px-3 py-2 text-center">
                    <p className="text-white font-black text-[14px]">{s.value}</p>
                    <p className="text-white/50 text-[10px]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-4 py-5 space-y-1.5">
              <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest px-3 mb-3">
                Management
              </p>
              {navItems.map(({ href, icon: Icon, label }) => {
                const active = pathname === href;
                return (
                  <Link key={href} href={href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-semibold transition-all duration-200 group
                      ${active
                        ? "bg-white/20 text-white shadow-inner"
                        : "text-white/50 hover:bg-white/10 hover:text-white"}`}>
                    <Icon className={`text-[20px] flex-shrink-0 transition-all ${active ? "text-[#A78BFA]" : "group-hover:text-[#A78BFA]"}`} />
                    <span>{label}</span>
                    {active && <span className="ml-auto w-2 h-2 rounded-full bg-[#A78BFA]" />}
                  </Link>
                );
              })}
            </nav>

            {/* Bottom */}
            <div className="px-4 py-4 border-t border-white/10 space-y-1">
              <Link href="/vendor/dashboard"
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/50 hover:bg-white/10 hover:text-white text-[13px] font-semibold transition-all">
                <MdStorefront className="text-[18px]" />
                Vendor Panel
              </Link>
              <Link href="/"
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/50 hover:bg-red-500/20 hover:text-red-300 text-[13px] font-semibold transition-all">
                <MdLogout className="text-[18px]" />
                Back to Store
              </Link>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 xl:ml-64 flex flex-col min-h-screen">

            {/* Top bar */}
            <header className="bg-white border-b border-[#EBEBEB] px-5 xl:px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
              <div className="flex items-center gap-4">
                <button onClick={() => setOpen(!open)}
                  className="xl:hidden w-9 h-9 rounded-xl bg-[#F4F6F8] flex items-center justify-center text-[#555]">
                  {open ? <MdClose className="text-[20px]" /> : <MdMenu className="text-[20px]" />}
                </button>
                <div className="hidden xl:flex items-center gap-2 text-[13px]">
                  <span className="text-[#999]">Admin</span>
                  <span className="text-[#CCC]">/</span>
                  <span className="text-[#1A1A1A] font-semibold capitalize">
                    {pathname.split("/").pop()}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="relative w-9 h-9 rounded-xl bg-[#F4F6F8] flex items-center justify-center">
                  <MdNotifications className="text-[20px] text-[#555]" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
                </button>
                <div className="flex items-center gap-2 bg-[#F0F0FF] border border-[#C4B5FD] px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#6C63FF] animate-pulse"></span>
                  <span className="text-[12px] font-bold text-[#6C63FF]">Admin Active</span>
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#6C63FF] flex items-center justify-center text-white font-black text-[14px]">
                  A
                </div>
              </div>
            </header>

            <main className="flex-1 p-5 xl:p-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}