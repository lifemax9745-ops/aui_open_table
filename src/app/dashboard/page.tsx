"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Users, Compass, HeartHandshake, Scale, MapPin, Clock, ArrowRight, Sparkles, ShieldCheck, Coffee, Network, User, Timer, Home, Globe, BookOpen, Plane, Tent, Baby, Pizza, Snowflake, Store, Megaphone, Flame, VenetianMask, Key, Swords, Map, Lock, Library, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const TABLE_TYPES = [
  {
    id: "connect",
    category: "Social",
    name: "Connect",
    icon: Users,
    desc: "Meet 5 new people. Ice-breaker prompts. Low pressure.",
    outcome: "Meaningful Friendships",
    color: "from-blue-600/40 to-cyan-400/10",
    borderHover: "hover:border-cyan-400/50",
    glow: "shadow-cyan-500/20",
    textHover: "group-hover:text-cyan-300"
  },
  {
    id: "purpose",
    category: "Deep",
    name: "Purpose",
    icon: Compass,
    desc: "Guided conversation about career, values, and life direction.",
    outcome: "Life Direction",
    color: "from-purple-600/40 to-pink-500/10",
    borderHover: "hover:border-purple-400/50",
    glow: "shadow-purple-500/20",
    textHover: "group-hover:text-purple-300"
  },
  {
    id: "giveback",
    category: "Social",
    name: "Give-Back",
    icon: HeartHandshake,
    desc: "Brainstorm a micro-service action for the AUI community.",
    outcome: "Generosity",
    color: "from-emerald-600/40 to-green-400/10",
    borderHover: "hover:border-emerald-400/50",
    glow: "shadow-emerald-500/20",
    textHover: "group-hover:text-emerald-300"
  },
  {
    id: "dilemma",
    category: "Deep",
    name: "Dilemma",
    icon: Scale,
    desc: "Discuss an ethical scenario relevant to AUI life. Debate.",
    outcome: "Ethical Leadership",
    color: "from-orange-600/40 to-red-500/10",
    borderHover: "hover:border-orange-400/50",
    glow: "shadow-orange-500/20",
    textHover: "group-hover:text-orange-300"
  },
  {
    id: "silent",
    category: "Academic",
    name: "Parallel Presence",
    icon: Coffee,
    desc: "Silent co-working. No small talk required. Just study alongside peers.",
    outcome: "Focus & Comfort",
    color: "from-slate-600/40 to-gray-500/10",
    borderHover: "hover:border-gray-400/50",
    glow: "shadow-gray-500/20",
    textHover: "group-hover:text-gray-300"
  },
  {
    id: "microbites",
    category: "Social",
    name: "Micro-Bites",
    icon: Timer,
    desc: "15-minute quick coffee in the cafeteria between classes.",
    outcome: "Fast Networking",
    color: "from-yellow-600/40 to-amber-500/10",
    borderHover: "hover:border-yellow-400/50",
    glow: "shadow-yellow-500/20",
    textHover: "group-hover:text-yellow-300"
  },
  {
    id: "club",
    category: "Events",
    name: "Club Recruitment",
    icon: Tent,
    desc: "Sit with Club Presidents (Debate, AI Society) instead of reading flyers.",
    outcome: "Community",
    color: "from-indigo-600/40 to-indigo-400/10",
    borderHover: "hover:border-indigo-400/50",
    glow: "shadow-indigo-500/20",
    textHover: "group-hover:text-indigo-300"
  },
  {
    id: "studyabroad",
    category: "Academic",
    name: "Study Abroad",
    icon: Plane,
    desc: "Match with students applying to the same country & returned students.",
    outcome: "Global Synergy",
    color: "from-teal-600/40 to-teal-400/10",
    borderHover: "hover:border-teal-400/50",
    glow: "shadow-teal-500/20",
    textHover: "group-hover:text-teal-300"
  },
  {
    id: "officehours",
    category: "Academic",
    name: "Office Hours",
    icon: BookOpen,
    desc: "Have coffee with a professor outside their sterile office.",
    outcome: "Mentorship",
    color: "from-rose-600/40 to-rose-400/10",
    borderHover: "hover:border-rose-400/50",
    glow: "shadow-rose-500/20",
    textHover: "group-hover:text-rose-300"
  },
  {
    id: "freshman",
    category: "Social",
    name: "Freshman Pods",
    icon: Baby,
    desc: "Orientation week survival. You are never eating alone your first week.",
    outcome: "Belonging",
    color: "from-sky-600/40 to-sky-400/10",
    borderHover: "hover:border-sky-400/50",
    glow: "shadow-sky-500/20",
    textHover: "group-hover:text-sky-300"
  },
  {
    id: "sga",
    category: "Events",
    name: "SGA Town Hall",
    icon: Megaphone,
    desc: "Eat with the Student Government President. No speeches, just honest feedback.",
    outcome: "Campus Change",
    color: "from-fuchsia-600/40 to-pink-400/10",
    borderHover: "hover:border-fuchsia-400/50",
    glow: "shadow-fuchsia-500/20",
    textHover: "group-hover:text-fuchsia-300"
  },
  {
    id: "persona",
    category: "Events",
    name: "Persona Mode",
    icon: VenetianMask,
    desc: "Roleplay table. You must strictly follow a hidden conversational constraint.",
    outcome: "Hilarious Chaos",
    color: "from-lime-600/40 to-green-400/10",
    borderHover: "hover:border-lime-400/50",
    glow: "shadow-lime-500/20",
    textHover: "group-hover:text-lime-300"
  },
];

const LIVE_TABLES = [
  { id: 'tbl_1', typeId: 'connect', capacity: 6, occupied: 3, number: 12 },
  { id: 'tbl_2', typeId: 'silent', capacity: 4, occupied: 1, number: 4 },
  { id: 'tbl_3', typeId: 'dilemma', capacity: 8, occupied: 7, number: 9 },
  { id: 'tbl_4', typeId: 'giveback', capacity: 6, occupied: 2, number: 8 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 200, damping: 20 } }
};

export default function DashboardPage() {
  const router = useRouter();
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [mainTab, setMainTab] = useState("Map");
  const [loading, setLoading] = useState(false);

  const displayedTables = LIVE_TABLES.filter(table => {
    const typeDef = TABLE_TYPES.find(t => t.id === table.typeId);
    return activeCategory === "All" || typeDef?.category === activeCategory;
  });

  const selectedTableData = LIVE_TABLES.find(t => t.id === selectedTable);
  const selectedTypeDef = selectedTableData ? TABLE_TYPES.find(t => t.id === selectedTableData.typeId) : null;
  const SelectedIcon = selectedTypeDef?.icon;

  const handleOptIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTable) return;
    
    setLoading(true);
    setTimeout(() => {
      router.push("/match");
    }, 1500);
  };

  return (
    <main className="flex-1 flex flex-col px-4 sm:px-6 py-12 max-w-6xl mx-auto w-full pb-32">
      {/* Premium Profile Action */}
      <div className="w-full flex justify-end items-center mb-8">
        <button 
          onClick={() => router.push('/network')} 
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors relative group shadow-[0_0_15px_rgba(255,255,255,0.05)]"
        >
          <User className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#05050a] animate-pulse" />
        </button>
      </div>
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8 text-center"
      >
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white">
            <Sparkles className="w-3 h-3 text-orange" />
            <span>AUI Pilot</span>
          </div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-orange/10 border border-orange/20 text-[10px] font-bold uppercase tracking-widest text-orange cursor-pointer hover:bg-orange/20 transition-colors">
            <Flame className="w-3 h-3" />
            <span>450 Points</span>
          </div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-orange/10 border border-orange/20 text-[10px] font-bold uppercase tracking-widest text-orange cursor-pointer hover:bg-orange/20 transition-colors">
            <Flame className="w-3 h-3" />
            <span>45 Day Streak</span>
          </div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-[10px] font-bold uppercase tracking-widest text-green-400">
            <ShieldCheck className="w-3 h-3" />
            <span>100% Trust</span>
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 mb-2 tracking-tighter">
          Tonight&apos;s Dinner
        </h1>
        <p className="text-sm text-white/50 font-medium">Opt-in closes at 4:00 PM. Matches sent at 5:00 PM.</p>
      </motion.header>

      {/* Main Navigation Tabs */}
      <div className="flex justify-center mb-12 relative z-20">
        <div className="flex w-full md:w-auto bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] snap-x">
          {["Map", "Activity", "Network", "Wrapped"].map(tab => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                if (tab === "Wrapped") {
                  router.push("/wrapped");
                } else {
                  setMainTab(tab);
                }
              }}
              className={clsx(
                "px-6 md:px-8 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap snap-center md:snap-align-none flex-1 md:flex-none text-center",
                mainTab === tab 
                  ? tab === "Wrapped" ? "bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-lg" : "bg-white text-black shadow-lg" 
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              {tab === "Wrapped" && <Sparkles className="w-3 h-3 inline-block mr-1.5 mb-0.5 animate-pulse" />}
              {tab}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleOptIn} className="w-full">
        {mainTab === "Map" && (
          <div className="flex flex-col w-full space-y-12">
            <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold text-white mr-3 border border-white/10">1</div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Choose your table type</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <AnimatePresence initial={false}>
              {displayedTables.map((table) => {
                const typeDef = TABLE_TYPES.find(t => t.id === table.typeId);
                if (!typeDef) return null;
                
                const isSelected = selectedTable === table.id;
                const isFull = table.occupied === table.capacity;
                const Icon = typeDef.icon;

                return (
                  <motion.button
                    key={table.id}
                    layout
                    type="button"
                    disabled={isFull && !isSelected}
                    onClick={() => setSelectedTable(isSelected ? null : table.id)}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={clsx(
                      "relative flex flex-col w-full p-6 sm:p-8 rounded-[2rem] border backdrop-blur-xl overflow-hidden transition-all duration-300 text-left group",
                      isSelected 
                        ? "bg-white/10 border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.3)] ring-1 ring-white/30" 
                        : "bg-[#0a0a0f]/80 border-white/10 hover:border-white/20 hover:bg-white/5",
                      isFull && !isSelected ? "opacity-50 grayscale cursor-not-allowed" : "cursor-pointer"
                    )}
                  >
                    {/* Background Subtle Glow when selected */}
                    {isSelected && (
                       <div className={clsx(
                         "absolute top-0 right-0 w-[300px] h-[300px] rounded-full blur-[80px] opacity-20 pointer-events-none -translate-y-1/2 translate-x-1/4 transition-all duration-700",
                         typeDef.color
                       )} />
                    )}

                    <div className="flex justify-between items-start w-full mb-6 relative z-10">
                      <div className={clsx(
                        "w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner transition-all duration-300",
                        isSelected ? "bg-white/20 border-white/40" : "bg-white/5 border-white/10 group-hover:bg-white/10"
                      )}>
                        <Icon className={clsx("w-7 h-7 transition-colors duration-300", isSelected ? "text-white" : "text-white/70")} />
                      </div>
                      
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-white/50 bg-white/5 px-2 py-1 rounded-md border border-white/10 mb-1">
                          {typeDef.category}
                        </span>
                        <span className={clsx(
                          "text-xs font-black tracking-widest uppercase",
                          isFull ? "text-red-400" : "text-white/70"
                        )}>
                          {isFull ? "Full" : `${table.capacity - table.occupied} / ${table.capacity} Seats`}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 flex-1">
                      <h3 className={clsx(
                        "text-xl sm:text-2xl font-black tracking-tight transition-colors duration-300 mb-3",
                        isSelected ? "text-white" : "text-white/90"
                      )}>
                        {typeDef.name}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed line-clamp-3 font-medium">
                        {typeDef.desc}
                      </p>
                    </div>

                    {/* Action Area */}
                    <div className="w-full relative z-10">
                       <AnimatePresence>
                         {isSelected && (
                           <motion.div
                             initial={{ height: 0, opacity: 0 }}
                             animate={{ height: "auto", opacity: 1 }}
                             exit={{ height: 0, opacity: 0 }}
                             className="overflow-hidden"
                           >
                              <div className="pt-4 border-t border-white/10 mt-2">
                                <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-[10px] uppercase tracking-widest font-bold text-white/80 w-fit">
                                  <Sparkles className="w-3 h-3 mr-1 text-yellow-400" />
                                  Outcome: {typeDef.outcome}
                                </div>
                              </div>
                           </motion.div>
                         )}
                       </AnimatePresence>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

        </section>

        {/* Step 2: Logistics */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[2.5rem] border border-white/10 -z-10" />
          <div className="p-8 md:p-10 backdrop-blur-xl rounded-[2.5rem]">
            <div className="flex items-center mb-8">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold text-white mr-3 border border-white/10">2</div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Logistics</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <label className="flex items-center text-sm font-bold text-white/80 mb-3 uppercase tracking-wider">
                  <MapPin className="w-4 h-4 mr-2 text-orange" />
                  Dining Hall
                </label>
                <div className="relative group">
                  <div className="absolute inset-0 bg-orange/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <select required className="relative w-full bg-black/50 border border-white/10 hover:border-white/20 rounded-2xl px-5 py-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-orange/50 transition-all shadow-inner font-medium text-lg">
                    <option value="">Select location...</option>
                    <optgroup label="On Campus">
                      <option value="cafet">Main Cafeteria (Cafet)</option>
                      <option value="proxy">Proxy</option>
                      <option value="pizzeria">Pizzeria</option>
                      <option value="americano">Americano Cafe (🔥 2X Points)</option>
                    </optgroup>
                    <optgroup label="Ifrane Partnerships (Off-Campus)">
                      <option value="cafe_paix">Cafe de la Paix (Verified Host)</option>
                      <option value="foodies">Foodies (Verified Host)</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center text-sm font-bold text-white/80 mb-3 uppercase tracking-wider">
                  <Clock className="w-4 h-4 mr-2 text-orange" />
                  Time Window
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['Early (6-7)', 'Mid (7-8)', 'Late (8-9)'].map((time) => (
                    <label key={time} className="cursor-pointer text-center relative group">
                      <input type="radio" name="time" value={time} className="peer sr-only" required />
                      <div className="absolute inset-0 bg-orange/20 rounded-2xl blur-md opacity-0 peer-checked:opacity-100 transition-opacity" />
                      <div className="relative h-full flex items-center justify-center px-2 py-4 rounded-2xl border border-white/10 bg-black/50 text-white/50 text-sm font-bold peer-checked:bg-gradient-to-br peer-checked:from-orange peer-checked:to-[#ff6b00] peer-checked:text-white peer-checked:border-orange/50 transition-all hover:bg-white/5 hover:border-white/20 shadow-inner">
                        {time}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center text-sm font-bold text-white/80 mb-3 uppercase tracking-wider">
                  <Globe className="w-4 h-4 mr-2 text-cyan-400" />
                  Table Language
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['English', 'French', 'Darija'].map((lang) => (
                    <label key={lang} className="cursor-pointer text-center relative group">
                      <input type="radio" name="lang" value={lang} className="peer sr-only" required />
                      <div className="absolute inset-0 bg-cyan-500/20 rounded-2xl blur-md opacity-0 peer-checked:opacity-100 transition-opacity" />
                      <div className="relative h-full flex items-center justify-center px-2 py-4 rounded-2xl border border-white/10 bg-black/50 text-white/50 text-sm font-bold peer-checked:bg-gradient-to-br peer-checked:from-cyan-600 peer-checked:to-blue-500 peer-checked:text-white peer-checked:border-cyan-400/50 transition-all hover:bg-white/5 hover:border-white/20 shadow-inner">
                        {lang}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Demo Pitch Extra Features */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex items-center mb-8">
            <h2 className="text-xl font-bold text-white/50 tracking-tight flex items-center uppercase">
              <Megaphone className="w-5 h-5 mr-3 text-white/30" />
              Platform Capabilities Demo
            </h2>
          </div>

          {/* Situational Capabilities */}
          <div className="flex flex-col space-y-4 w-full max-w-2xl mx-auto mb-12">
            {/* Leftover Loot Banner */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center p-4 bg-red-500/10 border border-red-500/20 rounded-2xl cursor-pointer hover:bg-red-500/20 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400 mr-4 shrink-0">
                <Pizza className="w-6 h-6" />
              </div>
              <div className="text-left flex-1">
                <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1">Leftover Loot Nearby</p>
                <p className="text-sm font-medium text-white/80 leading-tight">Free half-pizza at Proxy Table 4 (Expires in 10m)</p>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 shrink-0 ml-2" />
            </motion.div>

            {/* Snow Day Protocol Banner */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex items-center p-4 bg-blue-500/10 border border-blue-500/30 rounded-2xl cursor-pointer hover:bg-blue-500/20 transition-colors shadow-[0_0_20px_rgba(59,130,246,0.15)]"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mr-4 relative overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-blue-400/20 animate-pulse" />
                <Snowflake className="w-6 h-6 relative z-10" />
              </div>
              <div className="text-left flex-1">
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest flex items-center mb-1">
                  <span className="w-2 h-2 rounded-full bg-blue-400 mr-2 animate-ping" />
                  Snow Protocol Active
                </p>
                <p className="text-sm font-medium text-white/80 leading-tight">Outdoor dining disabled. Hot Chocolate mode enabled.</p>
              </div>
            </motion.div>
          </div>

          {/* Table Mode Library (Inactive Modes) */}
          <div className="pt-8 border-t border-white/5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-white/50 uppercase tracking-widest flex items-center">
                 <Library className="w-4 h-4 mr-2" />
                 Table Mode Library
              </h3>
              <span className="text-[10px] uppercase font-bold tracking-widest text-white/30 border border-white/10 px-2 py-1 rounded-full">Modes rotate weekly</span>
            </div>
            
            <div className="flex overflow-x-auto pb-4 gap-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] snap-x">
              {TABLE_TYPES.filter(t => !LIVE_TABLES.map(l => l.typeId).includes(t.id)).map(type => {
                const Icon = type.icon;
                return (
                  <div key={type.id} className="flex-none w-72 flex flex-col bg-white/5 border border-white/10 rounded-2xl p-5 group hover:bg-white/10 transition-colors cursor-help snap-start">
                    <div className="flex items-center mb-3">
                      <div className={clsx("p-3 rounded-xl bg-black/50 mr-4 border border-white/5 shadow-inner", type.textHover)}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white group-hover:text-white transition-colors leading-tight mb-0.5">{type.name}</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{type.outcome}</div>
                      </div>
                    </div>
                    <p className="text-xs font-medium text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                      {type.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </div>
        )}

        {mainTab === "Network" && (
        <div className="flex flex-col w-full space-y-12">
        {/* Missed Connections Network */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="pt-12 mt-12 border-t border-white/10 mb-12"
        >
          <div className="flex items-center mb-6">
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center">
              <Network className="w-5 h-5 mr-3 text-purple-400" />
              Missed Connections
            </h2>
          </div>
          <p className="text-sm text-white/50 mb-6 font-medium">You sat with these students recently but didn't exchange contact info.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Connection 1 */}
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between hover:bg-white/10 transition-colors group">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mr-3 border border-purple-500/20">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm group-hover:text-purple-300 transition-colors">Amina K.</div>
                  <div className="text-white/40 text-xs">Yesterday • Connect Table</div>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => alert('Virtual Coffee Request sent!')}
                className="text-[10px] uppercase tracking-widest font-bold bg-white/10 hover:bg-purple-500 hover:text-white text-white/80 px-3 py-2 rounded-xl transition-all"
              >
                Request Coffee
              </button>
            </div>
            {/* Connection 2 */}
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between hover:bg-white/10 transition-colors group">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mr-3 border border-blue-500/20">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm group-hover:text-blue-300 transition-colors">Omar F.</div>
                  <div className="text-white/40 text-xs">Tuesday • Dilemma Table</div>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => alert('Virtual Coffee Request sent!')}
                className="text-[10px] uppercase tracking-widest font-bold bg-white/10 hover:bg-blue-500 hover:text-white text-white/80 px-3 py-2 rounded-xl transition-all"
              >
                Request Coffee
              </button>
            </div>
          </div>
        </motion.section>

        {/* The Dorm Draft */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="pt-12 mt-12 border-t border-white/10 mb-24"
        >
          <div className="bg-gradient-to-br from-indigo-600/20 to-blue-600/20 border border-indigo-500/30 rounded-[2rem] p-8 relative overflow-hidden group shadow-[0_0_40px_rgba(79,70,229,0.1)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] group-hover:bg-indigo-500/40 transition-colors duration-1000" />
            
            <div className="flex items-center mb-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-indigo-500/30 text-indigo-300 flex items-center justify-center mr-4 border border-indigo-500/40">
                <Home className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight">The Dorm Draft</h2>
            </div>
            
            <p className="text-indigo-200/70 mb-6 font-medium relative z-10 max-w-lg">
              Housing selection for Fall 2026 is approaching. Based on your Open Table ratings and social battery compatibility, we've found 3 students with a 98% roommate match.
            </p>
            
            <div className="flex gap-3 relative z-10 mb-6">
              <div className="w-12 h-12 rounded-full border-2 border-indigo-500/50 bg-black/50 flex items-center justify-center text-indigo-300 font-bold text-xs">Y.B</div>
              <div className="w-12 h-12 rounded-full border-2 border-indigo-500/50 bg-black/50 flex items-center justify-center text-indigo-300 font-bold text-xs">A.K</div>
              <div className="w-12 h-12 rounded-full border-2 border-indigo-500/50 bg-black/50 flex items-center justify-center text-indigo-300 font-bold text-xs">O.F</div>
            </div>
            
            <button 
              type="button"
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-6 rounded-xl transition-colors relative z-10 shadow-lg"
            >
              View Roommate Profiles
            </button>
          </div>
        </motion.section>
        </div>
        )}

        {mainTab === "Activity" && (
        <div className="flex flex-col w-full max-w-2xl mx-auto space-y-8">
        {/* Gamification Hub */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="space-y-8"
        >
          {/* Faction War */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl relative overflow-hidden">
            <h3 className="text-sm font-bold text-white/70 mb-4 uppercase tracking-wider flex items-center">
              <Swords className="w-4 h-4 mr-2 text-yellow-500" />
              The Faction War (Monthly)
            </h3>
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-blue-400">Building 4 (62%)</span>
              <span className="text-red-400">Building 38 (38%)</span>
            </div>
            <div className="w-full bg-red-500/30 rounded-full h-3 overflow-hidden flex">
              <div className="bg-blue-500 h-full w-[62%] rounded-r-none transition-all duration-1000" />
            </div>
            <p className="text-xs text-white/40 mt-3 text-center">Building 4 is leading in Open Table opt-ins. Winning dorm gets a free Pizza Party.</p>
          </div>

          <div className="flex flex-col gap-6">
            {/* Sticker Book */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xl">
              <h3 className="text-sm font-bold text-white/70 mb-4 uppercase tracking-wider flex items-center">
                <Map className="w-4 h-4 mr-2 text-green-400" />
                Exploration Badges
              </h3>
              <div className="flex space-x-3">
                <div className="w-12 h-12 rounded-full bg-orange/20 border border-orange flex items-center justify-center opacity-100">
                  <Coffee className="w-5 h-5 text-orange" />
                </div>
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-40">
                  <Store className="w-5 h-5 text-white" />
                </div>
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-40">
                  <Pizza className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-[10px] text-white/40 mt-3 uppercase tracking-widest">Eat at all locations to unlock 'Ifrane Explorer'</p>
            </div>

            {/* VIP Lounge */}
            <div className="bg-gradient-to-br from-yellow-500/10 to-amber-600/10 border border-yellow-500/20 p-6 rounded-2xl relative overflow-hidden flex flex-col justify-center items-center text-center group cursor-not-allowed backdrop-blur-xl">
              <Lock className="w-6 h-6 text-yellow-500/50 mb-2 group-hover:text-yellow-500 transition-colors" />
              <h3 className="text-sm font-bold text-yellow-500 mb-1 uppercase tracking-wider">
                The VIP Lounge
              </h3>
              <p className="text-xs text-yellow-500/50 font-medium">Locked. Eat with 50 unique strangers to unlock exclusive sponsored dinners.</p>
            </div>
          </div>
        </motion.section>
        </div>
        )}

        {/* Global Floating Action Bar */}
        {mainTab === "Map" && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="fixed bottom-6 left-6 right-6 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[600px] p-2 bg-[#05050a]/80 backdrop-blur-3xl border border-white/10 rounded-3xl z-50 shadow-[0_20px_40px_rgba(0,0,0,0.5)] overflow-hidden transition-all duration-500"
          >
            <div className="flex items-center justify-between pl-6 pr-2 py-2">
              <div className="hidden sm:block text-sm font-bold text-white/50 uppercase tracking-widest">
                {selectedTable ? 'Table Selected' : 'Select a Table'}
              </div>
              <button
                type="submit"
                disabled={!selectedTable || loading}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-white text-black hover:bg-gray-200 font-black rounded-2xl transition-all disabled:opacity-30 disabled:cursor-not-allowed group relative overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.15)]"
              >
                <span className="relative z-10">{loading ? "Locking Seat..." : "Opt In"}</span>
                {!loading && <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />}
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </main>
  );
}
