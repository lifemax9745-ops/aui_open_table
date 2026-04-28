"use client";

import { useState, useEffect } from "react";
import { User, MapPin, Sparkles, CheckCircle2, MessageSquare, Lock, Unlock, Network, UserPlus, HeartHandshake, Check, Flame, AlertOctagon, Zap, Star, Trophy, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { useRouter } from "next/navigation";

export default function MatchRevealPage() {
  const router = useRouter();
  const [stage, setStage] = useState<"scanning" | "found" | "revealed" | "post_dinner" | "bailout">("scanning");
  const [unlocked, setUnlocked] = useState(false);
  const [scanText, setScanText] = useState("Analyzing 142 AUI profiles...");
  const [networkAdded, setNetworkAdded] = useState(false);
  const [wildcardActive, setWildcardActive] = useState(false);
  const [bailoutStatus, setBailoutStatus] = useState<"initiating" | "sent">("initiating");
  const [selectedTrophy, setSelectedTrophy] = useState<string | null>(null);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // The AI Neural Web Simulation
  useEffect(() => {
    const phrases = [
      "Analyzing 142 AUI profiles...",
      "Mapping SBA ↔ SSE complementarities...",
      "Balancing Introvert / Extrovert ratios...",
      "Identifying shared interests: Startups & Tech...",
      "Optimizing for Proxy location...",
      "Calculating semantic compatibility...",
      "Finalizing table dynamics..."
    ];

    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i < phrases.length) {
        setScanText(phrases[i]);
      } else {
        clearInterval(interval);
      }
    }, 800);

    const t1 = setTimeout(() => setStage("found"), 6500);
    const t2 = setTimeout(() => setStage("revealed"), 8000);
    
    return () => { 
      clearInterval(interval);
      clearTimeout(t1); 
      clearTimeout(t2); 
    };
  }, []);

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 text-center overflow-hidden relative">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-br from-orange/20 to-purple-600/20 rounded-full blur-[150px] mix-blend-screen opacity-50 animate-[spin_20s_linear_infinite]" />
      </div>

      <AnimatePresence mode="wait">
        {stage === "scanning" && (
          <motion.div 
            key="scanning"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            className="flex flex-col items-center justify-center max-w-md w-full"
          >
            <div className="relative w-48 h-48 mb-8">
              {/* Complex Orbital Animations */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                className="absolute inset-0 rounded-full border-t-2 border-r-2 border-orange opacity-80"
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 4, ease: "linear", repeat: Infinity }}
                className="absolute inset-4 rounded-full border-b-2 border-l-2 border-purple-500/60"
              />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 8, ease: "linear", repeat: Infinity }}
                className="absolute inset-8 rounded-full border-t border-white/20 dashed-border"
                style={{ borderStyle: "dashed" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Network className="w-10 h-10 text-orange animate-pulse" />
              </div>
              <div className="absolute inset-0 rounded-full bg-orange/10 blur-xl animate-pulse" />
            </div>
            
            <h2 className="text-3xl font-black text-white mb-3 tracking-tight">Curating your table...</h2>
            
            <motion.div 
              key={scanText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-white/70 font-medium h-8"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-orange/80 mr-2">[LOG]</span>
              {scanText}
            </motion.div>
          </motion.div>
        )}

        {stage === "found" && (
          <motion.div 
            key="found"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            className="flex flex-col items-center max-w-md w-full"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6 relative"
            >
              <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl animate-pulse" />
              <CheckCircle2 className="w-12 h-12 text-green-400 relative z-10" />
            </motion.div>
            <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Match Found!</h2>
            <p className="text-green-400 font-bold uppercase tracking-widest text-sm">Preparing your dossier...</p>
          </motion.div>
        )}

        {stage === "revealed" && (
          <motion.div 
            key="revealed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="w-full max-w-2xl text-left"
          >
            <div className="mb-8 text-center">
              <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 mb-3 tracking-tighter">Your Connect Table</h1>
              <div className="flex items-center justify-center space-x-2 text-orange font-bold uppercase tracking-widest text-sm bg-orange/10 border border-orange/20 px-4 py-1.5 rounded-full inline-flex mx-auto">
                <MapPin className="w-4 h-4" />
                <span>Proxy • 7:00 PM</span>
              </div>
            </div>

            {/* Glassmorphism Card */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange/50 to-purple-600/50 rounded-[2.5rem] blur opacity-30 group-hover:opacity-50 transition duration-1000" />
              <div className="relative bg-[#05050a]/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl overflow-hidden">
                
                {/* Shimmer sweep effect */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-45deg] animate-[shimmer_3s_infinite]" />

                <h3 className="text-xl font-bold text-white mb-8 tracking-tight border-b border-white/5 pb-4">Who&apos;s joining you</h3>
                
                {/* Introvert's Secret Mission */}
                <div className="mb-6 p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-start gap-4">
                  <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-purple-300 uppercase tracking-widest mb-1">Your Secret Mission</h4>
                    <p className="text-sm text-white/80 font-medium">Find out what TV show Youssef is currently binge-watching. You've got this.</p>
                  </div>
                </div>

                <div className="grid gap-4 mb-10">
                  {/* Participant 1 */}
                  <div className="flex items-center p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors relative overflow-hidden">
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-blue-500/10 to-transparent blur-xl" />
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mr-4 border border-blue-500/20 relative z-10">
                      <User className="w-6 h-6" />
                    </div>
                    <div className="relative z-10">
                      <div className="font-bold text-white text-lg">Youssef B.</div>
                      <div className="text-sm font-medium text-white/50">Senior • SBA</div>
                    </div>
                    <div className="ml-auto text-xs font-bold uppercase tracking-widest text-blue-400/50 relative z-10">Finance</div>
                  </div>
                  
                  {/* Participant 2 */}
                  <div className="flex items-center p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors relative overflow-hidden">
                    <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-purple-500/10 to-transparent blur-xl" />
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 mr-4 border border-purple-500/20 relative z-10">
                      <User className="w-6 h-6" />
                    </div>
                    <div className="relative z-10">
                      <div className="font-bold text-white text-lg">Sarah M.</div>
                      <div className="text-sm font-medium text-white/50">Sophomore • SSE</div>
                    </div>
                    <div className="ml-auto text-xs font-bold uppercase tracking-widest text-purple-400/50 relative z-10">CS</div>
                  </div>

                  {/* You */}
                  <div className="flex items-center p-4 rounded-2xl bg-orange/10 border border-orange/20 ring-1 ring-orange/10 shadow-[0_0_20px_rgba(255,140,0,0.1)] relative overflow-hidden">
                    <div className="w-12 h-12 rounded-xl bg-orange flex items-center justify-center text-white mr-4 shadow-inner relative z-10">
                      <User className="w-6 h-6" />
                    </div>
                    <div className="relative z-10">
                      <div className="font-bold text-white text-lg">You</div>
                      <div className="text-sm font-medium text-white/70">Junior • SHSS</div>
                    </div>
                  </div>
                </div>

                {/* Geofenced Icebreaker Section */}
                <div className="relative p-6 rounded-2xl border border-white/5 overflow-hidden transition-all duration-500 bg-white/[0.02] mb-6">
                  <MessageSquare className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 -rotate-12" />
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <h4 className="text-sm font-bold text-white/60 uppercase tracking-widest flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-orange/70" />
                      Ice Breaker Prompt
                    </h4>
                    {unlocked ? (
                      <span className="text-xs font-bold text-green-400 flex items-center uppercase tracking-widest bg-green-400/10 px-2 py-1 rounded-md">
                        <Unlock className="w-3 h-3 mr-1" />
                        Unlocked
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-orange flex items-center uppercase tracking-widest bg-orange/10 px-2 py-1 rounded-md">
                        <Lock className="w-3 h-3 mr-1" />
                        Locked
                      </span>
                    )}
                  </div>

                  <div className="relative z-10">
                    <p className={clsx(
                      "text-xl font-medium italic leading-relaxed transition-all duration-1000",
                      unlocked ? "text-white/90 blur-none" : "text-white/30 blur-[6px] select-none"
                    )}>
                      {wildcardActive 
                        ? "🔥 WILDCARD: What is the single most important 'unwritten rule' of surviving your first year at AUI?"
                        : `"An SBA student, an SSE student, and an SHSS student sit at a table... if you three had to launch a startup together tomorrow, what would it be?"`
                      }
                    </p>
                    
                    {!unlocked && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <button 
                          onClick={() => setUnlocked(true)}
                          className="px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-xl text-white font-bold text-sm transition-all shadow-lg flex items-center space-x-2"
                        >
                          <MapPin className="w-4 h-4" />
                          <span>I've Arrived at Proxy</span>
                        </button>
                        <p className="text-[10px] uppercase tracking-widest text-white/40 mt-3 font-bold">
                          Unlocks via geolocation
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Post-Dinner Transition Button */}
                {unlocked && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center gap-4 mt-6"
                  >
                    {!wildcardActive && (
                      <button
                        onClick={() => setWildcardActive(true)}
                        className="text-white/50 hover:text-orange text-xs font-bold uppercase tracking-widest transition-colors flex items-center mb-2"
                      >
                        <Zap className="w-3 h-3 mr-1" />
                        Awkward Silence? Push Wildcard
                      </button>
                    )}

                    <button
                      onClick={() => setStage("post_dinner")}
                      className="px-8 py-3 bg-white text-black font-black rounded-xl hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)] w-full max-w-xs"
                    >
                      Fast Forward: End Dinner
                    </button>

                    <button
                      onClick={() => {
                        setStage("bailout");
                        setTimeout(() => setBailoutStatus("sent"), 3000);
                      }}
                      className="text-white/30 hover:text-white/70 text-xs font-bold uppercase tracking-widest transition-colors flex items-center"
                    >
                      <Lock className="w-3 h-3 mr-1" />
                      Not Vibing? (Safety Exit)
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {stage === "post_dinner" && (
          <motion.div 
            key="post_dinner"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="w-full max-w-lg text-left"
          >
            <div className="mb-10 text-center">
              <div className="w-20 h-20 bg-orange/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(255,140,0,0.3)]">
                <HeartHandshake className="w-10 h-10 text-orange" />
              </div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 mb-3 tracking-tighter">Dinner Complete.</h1>
              <p className="text-white/50 font-medium">Did you build a new connection tonight?</p>
            </div>

            <div className="bg-[#05050a]/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange/10 blur-[80px] rounded-full" />
              
              <h3 className="text-xl font-bold text-white mb-6 tracking-tight relative z-10">Add to your AUI Network</h3>
              
              {!feedbackSubmitted ? (
                <div className="mb-8 relative z-10 bg-white/5 p-6 rounded-2xl border border-white/10">
                  <h4 className="text-sm font-bold text-white mb-3 text-center uppercase tracking-widest flex items-center justify-center">
                    <Trophy className="w-4 h-4 mr-2 text-yellow-500" />
                    Award a Vibe Trophy
                  </h4>
                  <p className="text-xs text-center text-white/40 mb-4">No stars. Just positive vibes. Award this table a trophy.</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {['Deep Thinkers', 'Absolute Chaos', 'Icebreakers', 'Hilarious'].map((trophy) => (
                      <button
                        key={trophy}
                        type="button"
                        onClick={() => setSelectedTrophy(trophy)}
                        className={clsx(
                          "py-3 px-2 rounded-xl text-xs font-bold transition-all border",
                          selectedTrophy === trophy 
                            ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]" 
                            : "bg-black/40 border-white/10 text-white/50 hover:bg-white/5"
                        )}
                      >
                        {trophy}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setFeedbackSubmitted(true)}
                    disabled={!selectedTrophy}
                    className="w-full py-3 bg-yellow-500 text-black font-black text-xs uppercase tracking-widest rounded-xl disabled:opacity-30 transition-opacity"
                  >
                    Submit Trophy
                  </button>
                </div>
              ) : (
                <div className="mb-8 relative z-10 bg-green-500/10 p-4 rounded-2xl border border-green-500/20 flex flex-col items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-green-400 mb-2" />
                  <p className="text-xs font-bold text-green-400 uppercase tracking-widest">Feedback Recorded</p>
                </div>
              )}

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mr-4 border border-blue-500/20">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-white">Youssef B.</div>
                      <div className="text-xs font-medium text-white/50">Senior • SBA</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setNetworkAdded(true)}
                    disabled={networkAdded}
                    className={clsx(
                      "p-2 rounded-xl border transition-all",
                      networkAdded ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                    )}
                  >
                    {networkAdded ? <Check className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 mr-4 border border-purple-500/20">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-white">Sarah M.</div>
                      <div className="text-xs font-medium text-white/50">Sophomore • SSE</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setNetworkAdded(true)}
                    disabled={networkAdded}
                    className={clsx(
                      "p-2 rounded-xl border transition-all",
                      networkAdded ? "bg-green-500/20 border-green-500/40 text-green-400" : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                    )}
                  >
                    {networkAdded ? <Check className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Belonging Streak Gamification */}
              {networkAdded && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-8 pt-6 border-t border-white/10"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-bold text-white flex items-center">
                      <Flame className="w-5 h-5 text-orange mr-2 animate-pulse" />
                      3-Week Open Table Streak!
                    </h4>
                    <span className="text-xs font-bold text-orange bg-orange/10 px-2 py-1 rounded-md uppercase tracking-widest">
                      On Fire
                    </span>
                  </div>
                  
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-2">
                    <motion.div 
                      initial={{ width: "40%" }}
                      animate={{ width: "60%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-orange to-purple-500"
                    />
                  </div>
                  <p className="text-xs font-medium text-white/50 text-right">
                    2 more weeks for a <span className="text-white/90">Free Americano Coffee</span> ☕
                  </p>
                </motion.div>
              )}

              {/* Ghosting Penalty UI */}
              <div className="mt-8 text-center flex flex-col items-center">
                <button 
                  onClick={() => alert("Simulating Ghosting Report: User trust score will be penalized.")}
                  className="text-[10px] uppercase tracking-widest text-white/30 hover:text-red-400 font-bold transition-colors flex items-center"
                >
                  <AlertOctagon className="w-3 h-3 mr-1" />
                  Someone didn't show up? Report Ghosting
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <button 
                  onClick={() => router.push("/reflection")}
                  className="w-full py-4 bg-orange hover:bg-orange/90 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(255,140,0,0.2)]"
                >
                  Leave Feedback & View Impact
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {stage === "bailout" && (
          <motion.div 
            key="bailout"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md text-center bg-[#05050a]/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden"
          >
            {/* Subtle pulse background */}
            <div className="absolute inset-0 bg-blue-900/10 animate-pulse" />
            
            <AnimatePresence mode="wait">
              {bailoutStatus === "initiating" ? (
                <motion.div
                  key="initiating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="relative z-10"
                >
                  <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-6" />
                  <h2 className="text-2xl font-bold text-white mb-2">Initiating Safe Exit...</h2>
                  <p className="text-white/50 text-sm">Drafting a polite automated excuse to your table.</p>
                </motion.div>
              ) : (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative z-10"
                >
                  <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-blue-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-4">Graceful Exit Complete</h2>
                  
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left mb-8">
                    <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Notification Sent to Table:</div>
                    <div className="text-sm text-white/90 italic">
                      "Hey guys, so sorry but I had a sudden academic conflict come up and won't be able to stay. Have a great dinner!"
                    </div>
                  </div>

                  <button 
                    onClick={() => router.push("/dashboard")}
                    className="w-full py-4 bg-white hover:bg-gray-200 text-black font-bold rounded-xl transition-all"
                  >
                    Return to Dashboard
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
