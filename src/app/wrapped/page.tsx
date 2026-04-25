"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, ArrowRight, Home } from "lucide-react";
import { useRouter } from "next/navigation";

export default function WrappedPage() {
  const router = useRouter();
  const [slide, setSlide] = useState(0);

  const nextSlide = () => {
    if (slide < 5) setSlide(slide + 1);
  };

  return (
    <main 
      className="flex-1 w-full h-screen fixed inset-0 z-50 flex flex-col cursor-pointer overflow-hidden"
      onClick={nextSlide}
    >
      {/* Background Gradients changing per slide */}
      <div className="absolute inset-0 -z-10 transition-colors duration-1000 ease-in-out"
           style={{
             background: slide === 0 ? "linear-gradient(to bottom right, #ff8c00, #9333ea)" :
                         slide === 1 ? "linear-gradient(to bottom right, #3b82f6, #1e40af)" :
                         slide === 2 ? "linear-gradient(to bottom right, #10b981, #047857)" :
                         slide === 3 ? "linear-gradient(to bottom right, #f43f5e, #9f1239)" :
                         "linear-gradient(to bottom right, #05050a, #1a1a2e)"
           }}
      />

      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-2 z-20">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: i < slide ? "100%" : "0%" }}
              animate={{ width: i <= slide ? "100%" : "0%" }}
              transition={{ duration: i === slide ? 5 : 0.2, ease: "linear" }}
              onAnimationComplete={() => {
                if (i === slide && slide < 5) nextSlide();
              }}
              className="h-full bg-white rounded-full"
            />
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Slide 0: Intro */}
        {slide === 0 && (
          <motion.div 
            key="s0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="flex-1 flex flex-col items-center justify-center p-8 text-center"
          >
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tighter mb-4">
              Spring 2026<br/>was wild.
            </h1>
            <p className="text-xl text-white/80 font-medium">Ready to see your AUI Open Table recap?</p>
            <p className="text-sm font-bold text-white/50 uppercase tracking-widest mt-12 animate-pulse flex items-center">
              Tap to continue <ArrowRight className="w-4 h-4 ml-2" />
            </p>
          </motion.div>
        )}

        {/* Slide 1: Total Tables */}
        {slide === 1 && (
          <motion.div 
            key="s1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex-1 flex flex-col justify-center p-8 text-left"
          >
            <h2 className="text-3xl text-white/80 font-bold mb-2">You stepped out of your comfort zone.</h2>
            <h1 className="text-7xl font-black text-white leading-none tracking-tighter mb-6">
              14 Times.
            </h1>
            <p className="text-2xl text-white/90 font-medium">You sat at 14 Connect Tables this semester.</p>
          </motion.div>
        )}

        {/* Slide 2: Demographics */}
        {slide === 2 && (
          <motion.div 
            key="s2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex-1 flex flex-col justify-center p-8 text-left"
          >
            <h2 className="text-3xl text-white/80 font-bold mb-8">You met people from all over campus.</h2>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-white font-black text-2xl mb-2">
                  <span>SSE Students</span>
                  <span>8</span>
                </div>
                <div className="w-full bg-white/20 h-4 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: "60%" }} transition={{ delay: 0.5, duration: 1 }} className="h-full bg-white" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-white font-black text-2xl mb-2">
                  <span>SBA Students</span>
                  <span>4</span>
                </div>
                <div className="w-full bg-white/20 h-4 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: "30%" }} transition={{ delay: 0.7, duration: 1 }} className="h-full bg-white/70" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-white font-black text-2xl mb-2">
                  <span>SHSS Students</span>
                  <span>2</span>
                </div>
                <div className="w-full bg-white/20 h-4 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: "15%" }} transition={{ delay: 0.9, duration: 1 }} className="h-full bg-white/50" />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Slide 3: Top Location */}
        {slide === 3 && (
          <motion.div 
            key="s3"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="flex-1 flex flex-col items-center justify-center p-8 text-center"
          >
            <h2 className="text-3xl text-white/80 font-bold mb-6">Your most frequented spot was...</h2>
            <motion.div 
              initial={{ rotate: -10, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", bounce: 0.6, delay: 0.5 }}
              className="bg-white text-rose-600 font-black text-6xl md:text-8xl py-6 px-10 rounded-[3rem] shadow-2xl rotate-[-2deg]"
            >
              PROXY
            </motion.div>
            <p className="text-xl text-white mt-8 font-medium italic">They basically know your order by heart now.</p>
          </motion.div>
        )}

        {/* Slide 4: Freshman Echo */}
        {slide === 4 && (
          <motion.div 
            key="s4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="flex-1 flex flex-col items-center justify-center p-8 text-center"
          >
            <h2 className="text-3xl text-white/80 font-bold mb-6 italic">"The Echo Protocol" activated...</h2>
            <p className="text-2xl text-white mt-8 font-medium">
              We noticed you are graduating in 2 weeks.
            </p>
            <p className="text-2xl text-white/70 mt-4 font-medium">
              Your very first Open Table was with <strong className="text-white">Youssef, Sarah, and Amine</strong> in Fall 2022.
            </p>
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="mt-12 px-8 py-4 bg-white text-rose-600 font-black rounded-full shadow-2xl hover:scale-105 transition-transform"
            >
              Reunite the Original 4
            </motion.button>
          </motion.div>
        )}

        {/* Slide 5: Final Share Screen */}
        {slide === 5 && (
          <motion.div 
            key="s5"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-8 text-center relative z-10"
          >
            {/* Glossy card */}
            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[3rem] shadow-2xl max-w-sm w-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange blur-[50px] opacity-50" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500 blur-[50px] opacity-50" />
              
              <h3 className="text-white font-black text-3xl tracking-tight mb-2 relative z-10">AUI Wrapped</h3>
              <p className="text-white/60 font-bold uppercase tracking-widest text-xs mb-8 relative z-10">Spring 2026</p>
              
              <div className="space-y-4 mb-8 relative z-10">
                <div className="bg-black/20 rounded-2xl p-4 flex justify-between items-center">
                  <span className="text-white/80 font-medium">New Connections</span>
                  <span className="text-white font-black text-xl">14</span>
                </div>
                <div className="bg-black/20 rounded-2xl p-4 flex justify-between items-center">
                  <span className="text-white/80 font-medium">Top Vibe</span>
                  <span className="text-white font-black text-xl">Dilemma</span>
                </div>
                <div className="bg-black/20 rounded-2xl p-4 flex justify-between items-center">
                  <span className="text-white/80 font-medium">Network Growth</span>
                  <span className="text-green-400 font-black text-xl">+42%</span>
                </div>
              </div>

              <div className="space-y-3 relative z-10" onClick={(e) => e.stopPropagation()}>
                <button className="w-full bg-[#E1306C] hover:bg-[#C13584] text-white font-black py-4 rounded-2xl transition-colors flex items-center justify-center shadow-lg">
                  <Share2 className="w-5 h-5 mr-2" />
                  Share to Instagram
                </button>
                <button 
                  onClick={() => router.push("/dashboard")}
                  className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-2xl transition-colors flex items-center justify-center"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Back to Dashboard
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
