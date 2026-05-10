"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import FooterPage from "./footer/Page";
import Subcribe from "@/components/Home/Subcribe";
import ReduxProvider from "@/store/Provider";
import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Vendor panel এ Navbar, Subscribe, Footer দেখাবে না
  const isVendorPage = pathname?.startsWith("/vendor");

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <ReduxProvider>
          {!isVendorPage && <Navbar />}
          <main className="flex-1">{children}</main>
          {!isVendorPage && <Subcribe />}
          {!isVendorPage && <FooterPage />}
        </ReduxProvider>
      </body>
    </html>
  );
}