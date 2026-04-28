"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Trophy, Network, Flame, Award, Crosshair, Users, Shield, Star, Zap, ArrowLeft } from "lucide-react";

export default function NetworkPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"stats" | "bounties">("stats");

  return (
    <main className="min-h-screen bg-[#05050a] text-white p-4 md:p-8 overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 pt-4">
        <header className="mb-8">
          <button 
            onClick={() => router.push('/dashboard')}
            className="flex items-center text-white/50 hover:text-white transition-colors mb-6 text-xs font-bold uppercase tracking-widest bg-white/5 px-4 py-2 w-fit rounded-xl border border-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </button>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Your Neural Network</h1>
          <p className="text-white/50 font-medium">Track your connections, badges, and social ROI.</p>
        </header>

        {/* Top Profile Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 rounded-[2rem] p-6 mb-8 flex flex-col md:flex-row items-center justify-between backdrop-blur-xl"
        >
          <div className="flex items-center mb-4 md:mb-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-orange to-red-500 flex items-center justify-center border-4 border-[#05050a] shadow-lg shadow-orange/20 mr-4">
              <span className="text-xl font-black">AM</span>
            </div>
            <div>
              <h2 className="text-xl font-black">Ahmed M.</h2>
              <p className="text-sm text-white/50 font-medium">Software Engineering, Class of '26</p>
            </div>
          </div>
          
          <div className="flex space-x-6">
            <div className="text-center">
              <div className="text-2xl font-black text-orange">2,450</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Connector Pts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-purple-400">98%</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Trust Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-blue-400 flex items-center justify-center"><Flame className="w-5 h-5 mr-1" /> 4</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Week Streak</div>
            </div>
          </div>
        </motion.div>

        {/* Tab Selection */}
        <div className="flex space-x-2 mb-6 bg-white/5 p-1 rounded-2xl w-fit">
          <button 
            onClick={() => setActiveTab("stats")}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "stats" ? "bg-white/10 text-white" : "text-white/50 hover:text-white"}`}
          >
            Gamification & Badges
          </button>
          <button 
            onClick={() => setActiveTab("bounties")}
            className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "bounties" ? "bg-white/10 text-white" : "text-white/50 hover:text-white"}`}
          >
            Campus Bounties
          </button>
        </div>

        {activeTab === "stats" ? (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Badges Section */}
            <div>
              <h3 className="text-sm font-bold text-white/70 uppercase tracking-widest mb-4 flex items-center">
                <Award className="w-4 h-4 mr-2 text-orange" />
                Unlocked Badges
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Interdisciplinary Thinker", desc: "Sat with 3 different majors", icon: Network, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
                  { name: "The Icebreaker", desc: "Initiated 5 conversations", icon: Zap, color: "text-orange", bg: "bg-orange/10", border: "border-orange/20" },
                  { name: "Campus Mentor", desc: "Sat with 5 Freshmen", icon: Shield, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
                  { name: "Locked: Super-Connector", desc: "Connect 10 strangers", icon: Users, color: "text-white/20", bg: "bg-white/5", border: "border-white/10" },
                ].map((badge, i) => (
                  <div key={i} className={`p-4 rounded-2xl border ${badge.border} ${badge.bg} flex flex-col items-center text-center relative overflow-hidden group`}>
                    <div className="w-12 h-12 rounded-full bg-[#05050a]/50 flex items-center justify-center mb-3">
                      <badge.icon className={`w-6 h-6 ${badge.color}`} />
                    </div>
                    <div className={`text-xs font-bold mb-1 ${badge.name.includes("Locked") ? "text-white/30" : "text-white"}`}>{badge.name}</div>
                    <div className="text-[10px] text-white/40 leading-tight">{badge.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Synergy & Lineage */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] backdrop-blur-xl">
                <h3 className="text-sm font-bold text-white/70 uppercase tracking-widest mb-2">Cross-Major Synergy</h3>
                <p className="text-xs text-white/40 mb-6 font-medium">Your network diversity breakdown.</p>
                
                <div className="space-y-4">
                  {[
                    { major: "SBA (Business)", percentage: 65, color: "bg-blue-500" },
                    { major: "SSE (Engineering)", percentage: 25, color: "bg-purple-500" },
                    { major: "SHSS (Arts)", percentage: 10, color: "bg-orange" },
                  ].map((stat, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-white/70">{stat.major}</span>
                        <span className="text-white">{stat.percentage}%</span>
                      </div>
                      <div className="w-full bg-black/50 h-2 rounded-full">
                        <div className={`h-2 rounded-full ${stat.color}`} style={{ width: `${stat.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                  <p className="text-[10px] text-purple-300 font-bold uppercase tracking-widest">Synergy Quest</p>
                  <p className="text-xs text-white/70 mt-1">Dine with 2 more SHSS students to level up your network diversity!</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem] backdrop-blur-xl">
                <h3 className="text-sm font-bold text-white/70 uppercase tracking-widest mb-2">Table Lineages</h3>
                <p className="text-xs text-white/40 mb-6 font-medium">Impact ripple from tables you hosted.</p>
                
                <div className="flex flex-col items-center justify-center mt-6">
                   <div className="w-12 h-12 rounded-full bg-orange/20 border border-orange text-orange flex items-center justify-center font-bold shadow-[0_0_15px_rgba(255,140,0,0.2)] z-10 mb-2">You</div>
                   
                   <div className="w-[2px] h-4 bg-white/20" />
                   
                   <div className="flex items-start justify-center w-full max-w-[200px] relative">
                     {/* Horizontal connector line */}
                     <div className="absolute top-0 left-[16%] right-[16%] h-[2px] bg-white/20" />
                     {/* Vertical stems and children */}
                     <div className="flex-1 flex flex-col items-center">
                        <div className="w-[2px] h-4 bg-white/20" />
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center text-xs text-purple-300 font-bold">3</div>
                     </div>
                     <div className="flex-1 flex flex-col items-center">
                        <div className="w-[2px] h-4 bg-white/20" />
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-xs text-blue-300 font-bold">8</div>
                     </div>
                     <div className="flex-1 flex flex-col items-center">
                        <div className="w-[2px] h-4 bg-white/20" />
                        <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center text-xs text-green-300 font-bold">2</div>
                     </div>
                   </div>
                </div>
                <div className="text-center mt-6">
                  <span className="text-2xl font-black text-white">13</span>
                  <p className="text-xs text-white/50 font-medium">Total connections spawned from your discussions.</p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Presidential Bounties */}
            <div className="bg-gradient-to-r from-red-500/10 to-orange/10 border border-red-500/20 p-6 rounded-[2rem] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <Crosshair className="w-24 h-24 text-red-500/20 -mt-6 -mr-6" />
              </div>
              <div className="inline-block px-3 py-1 bg-red-500/20 text-red-400 text-[9px] font-black uppercase tracking-widest rounded-md mb-4 border border-red-500/30">
                Presidential Bounty
              </div>
              <h3 className="text-xl font-black text-white mb-2 tracking-tight">The Melting Pot Challenge</h3>
              <p className="text-sm text-white/60 mb-6 max-w-md">Sit at a table with 3 other students who are all from different hometowns in Morocco. Discuss your favorite local traditions.</p>
              
              <div className="flex items-center justify-between p-4 bg-[#05050a]/50 rounded-xl border border-white/5">
                <div className="flex items-center">
                  <Trophy className="w-5 h-5 text-yellow-400 mr-3" />
                  <div>
                    <div className="text-xs font-bold text-white">Reward: Premium Meal Swipe</div>
                    <div className="text-[10px] text-white/40">Sponsored by Student Affairs</div>
                  </div>
                </div>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition-colors border border-white/10">
                  Accept Quest
                </button>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
              <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 text-[9px] font-black uppercase tracking-widest rounded-md mb-4 border border-blue-500/30">
                Community Quest
              </div>
              <h3 className="text-lg font-black text-white mb-2 tracking-tight">SBA Exam Debrief</h3>
              <p className="text-sm text-white/60 mb-6">Host an Open Table for Freshmen who just took the Intro to Finance midterm to help them decompress.</p>
              
              <div className="flex items-center justify-between p-4 bg-[#05050a]/50 rounded-xl border border-white/5">
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-orange mr-3" />
                  <div>
                    <div className="text-xs font-bold text-white">Reward: +500 Connector Points</div>
                    <div className="text-[10px] text-white/40">Unlocks 'Mentor' Badge progress</div>
                  </div>
                </div>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-lg transition-colors border border-white/10">
                  Host Table
                </button>
              </div>
            </div>

          </motion.div>
        )}

      </div>
    </main>
  );
}
