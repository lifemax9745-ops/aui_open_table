import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Utensils } from "lucide-react";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AUI Open Table",
  description: "AI-Powered Dinner Matching for Belonging",
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#1a1a2e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#05050a] text-light-grey font-sans selection:bg-orange/50 selection:text-white relative overflow-x-hidden">
        
        {/* ELITE AMBIENT BACKGROUND */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px] animate-[pulse_8s_ease-in-out_infinite]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-orange/10 blur-[150px] animate-[pulse_10s_ease-in-out_infinite_reverse]" />
          <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-purple-900/10 blur-[100px] animate-[pulse_12s_ease-in-out_infinite]" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#05050a]/40 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#05050a]/20">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3 group relative">
              <div className="absolute inset-0 bg-orange/20 rounded-xl blur-md scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-9 h-9 bg-gradient-to-br from-orange to-[#ff6b00] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,140,0,0.3)] relative z-10 border border-white/10 group-hover:border-white/30 transition-colors">
                <Utensils className="w-4 h-4 text-white drop-shadow-md" />
              </div>
              <span className="font-black text-white tracking-tight text-lg relative z-10">
                Open Table
              </span>
            </Link>
            <nav className="flex items-center space-x-6">
              <Link href="/admin" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-orange transition-colors">
                Admin
              </Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
