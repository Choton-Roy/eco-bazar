"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import FooterPage from "./footer/Page";
import Subcribe from "@/components/Home/Subcribe";
import ReduxProvider from "@/store/Provider";
import { SessionProvider } from "next-auth/react";
import { usePathname } from "next/navigation";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isPanel =
    pathname?.startsWith("/vendor")   ||
    pathname?.startsWith("/admin")    ||
    pathname?.startsWith("/login")    ||
    pathname?.startsWith("/register") ||
    pathname?.startsWith("/singin");

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <SessionProvider>
          <ReduxProvider>
            {!isPanel && <Navbar />}
            {/* Navbar height এর জন্য padding */}
            <main className={`flex-1 ${!isPanel ? "pt-[140px] xl:pt-[160px]" : ""}`}>
              {children}
            </main>
            {!isPanel && <Subcribe />}
            {!isPanel && <FooterPage />}
          </ReduxProvider>
        </SessionProvider>
      </body>
    </html>
  );
}