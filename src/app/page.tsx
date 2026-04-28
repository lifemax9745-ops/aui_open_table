"use client";

import { Utensils, ArrowRight, Sparkles, ShieldCheck, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";

export default function LoginPage() {
  const router = useRouter();
  const [authStatus, setAuthStatus] = useState<"idle" | "authenticating" | "verified">("idle");

  const handleSSO = (e: React.MouseEvent) => {
    e.preventDefault();
    setAuthStatus("authenticating");
    
    setTimeout(() => {
      setAuthStatus("verified");
      setTimeout(() => {
        router.push("/setup");
      }, 1000);
    }, 2500);
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 text-center relative overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange/20 rounded-full blur-[120px] mix-blend-screen opacity-50" />
      </div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-20 h-20 bg-gradient-to-br from-orange to-[#ff6b00] rounded-3xl flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(255,140,0,0.4)] relative"
      >
        <div className="absolute inset-0 rounded-3xl border-2 border-white/20" />
        <Utensils className="w-10 h-10 text-white drop-shadow-md" />
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="inline-flex items-center space-x-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 mb-8 backdrop-blur-md shadow-inner"
      >
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block shadow-[0_0_10px_rgba(74,222,128,1)]" />
        <span className="font-medium tracking-wide">47 students matching tonight</span>
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-6 tracking-tighter"
      >
        No student eats alone.
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-xl text-white/50 mb-12 max-w-lg mx-auto font-medium"
      >
        AUI Open Table uses AI to turn dinner into AUI&apos;s most powerful belonging ritual.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-md relative group"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-orange to-purple-600 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
        <div className="relative bg-black/60 border border-white/10 rounded-[2rem] p-8 md:p-10 backdrop-blur-xl shadow-2xl">
          
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {authStatus === "idle" && (
                <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <button 
                    onClick={handleSSO}
                    className="w-full flex items-center justify-center bg-white text-black hover:bg-gray-100 font-semibold py-4 px-6 rounded-xl transition-all group relative overflow-hidden shadow-md border border-gray-200"
                  >
                    <svg className="w-5 h-5 mr-3 flex-shrink-0" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 0H0v10h10V0z" fill="#f25022"/>
                      <path d="M21 0H11v10h10V0z" fill="#7fba00"/>
                      <path d="M10 11H0v10h10V11z" fill="#00a4ef"/>
                      <path d="M21 11H11v10h10V11z" fill="#ffb900"/>
                    </svg>
                    <span className="relative z-10 text-lg">Sign in with Microsoft</span>
                  </button>
                  <p className="text-xs text-white/40 mt-4 font-medium uppercase tracking-widest text-center">
                    Requires verified @aui.ma account
                  </p>
                </motion.div>
              )}

              {authStatus === "authenticating" && (
                <motion.div key="authenticating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center py-4">
                  <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4" />
                  <p className="text-white font-bold tracking-widest uppercase text-sm animate-pulse">Contacting Microsoft Azure AD...</p>
                </motion.div>
              )}

              {authStatus === "verified" && (
                <motion.div key="verified" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center py-4">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                    <ShieldCheck className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-white font-black text-xl mb-1">Student Verified</h3>
                  <p className="text-green-400 font-bold uppercase tracking-widest text-xs">Secure Access Granted</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </motion.div>
    </main>
  );
}
