import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bridge Radar – TradFi × Crypto Intelligence",
  description: "Real-time tracking of TradFi-Crypto collaborations, partnerships, and business opportunities.",
  keywords: ["TradFi", "crypto", "stablecoin", "tokenization", "custody", "fintech"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-gray-950 text-gray-100 min-h-screen antialiased`}>
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {children}
        </main>
        <footer className="border-t border-gray-800 mt-16 py-8 text-center text-xs text-gray-600">
          <p>Bridge Radar · TradFi × Crypto Intelligence · Built for business development professionals</p>
          <p className="mt-1">Data sourced from public newsrooms, blogs, and regulatory announcements. Not financial advice.</p>
        </footer>
      </body>
    </html>
  );
}
