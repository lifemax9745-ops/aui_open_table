"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, GraduationCap, Sparkles, UtensilsCrossed, Globe, ArrowLeft, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

export default function SetupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState(0);
  const [school, setSchool] = useState("");
  const [year, setYear] = useState("");
  const [socialBattery, setSocialBattery] = useState("50");
  const [interests, setInterests] = useState<string[]>([]);
  const [dietary, setDietary] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>(["English"]);
  const [womenOnly, setWomenOnly] = useState(false);

  const handleNext = () => setStep((s) => Math.min(s + 1, 5));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 5) {
      handleNext();
      return;
    }
    
    setStep(6);
    
    setTimeout(() => setLoadingPhase(1), 1500);
    setTimeout(() => setLoadingPhase(2), 3000);
    
    setTimeout(() => {
      router.push("/dashboard");
    }, 4500);
  };

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest));
    } else if (interests.length < 3) {
      setInterests([...interests, interest]);
    }
  };

  const toggleDietary = (diet: string) => {
    if (diet === "None") {
      setDietary(["None"]);
      return;
    }
    const newDietary = dietary.filter(d => d !== "None");
    if (newDietary.includes(diet)) {
      setDietary(newDietary.filter(d => d !== diet));
    } else {
      setDietary([...newDietary, diet]);
    }
  };

  const toggleLanguage = (lang: string) => {
    if (languages.includes(lang)) {
      // Don't allow empty languages, default to English
      if (languages.length === 1) return;
      setLanguages(languages.filter(l => l !== lang));
    } else {
      setLanguages([...languages, lang]);
    }
  };

  const schools = [
    { id: "sse", name: "SSE", full: "Engineering" },
    { id: "sba", name: "SBA", full: "Business" },
    { id: "shss", name: "SHSS", full: "Humanities" },
    { id: "lc", name: "LC", full: "Language Center" },
  ];

  const years = ["Freshman", "Sophomore", "Junior", "Senior", "Grad"];
  const allInterests = ["Startups", "Gaming", "Sports", "Music", "Art", "Politics", "Tech", "Travel", "Food"];
  const allDietary = ["None", "Halal", "Vegan", "Vegetarian", "Gluten-Free", "Nut Allergy"];
  const allLanguages = ["English", "French", "Darija", "Spanish"];

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 md:py-12 max-w-2xl mx-auto w-full relative z-10">
      
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[120px] mix-blend-screen opacity-50" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full relative group"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
        <div className="relative bg-[#05050a]/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] md:rounded-[2.5rem] p-5 md:p-12 shadow-2xl flex flex-col justify-between">
          
          <header className="mb-5 flex items-center justify-between">
            {step > 1 && (
              <button onClick={handlePrev} className="text-white/50 hover:text-white transition-colors p-1">
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="flex-1 text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-white/40">Step {step} of 5</span>
            </div>
            {step > 1 && <div className="w-6" />} {/* Spacer */}
          </header>

          <form onSubmit={handleComplete} className="flex-1 flex flex-col justify-center relative">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-5">
                    <h2 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tighter">Which school are you in?</h2>
                    <p className="text-white/50 text-sm">This helps us cluster you with the right crowd.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {schools.map((s) => (
                      <label key={s.id} className="cursor-pointer relative group/btn">
                        <input type="radio" name="school" value={s.id} onChange={() => { setSchool(s.id); setTimeout(handleNext, 300); }} className="peer sr-only" required />
                        <div className="absolute inset-0 bg-purple-500/20 rounded-2xl blur-md opacity-0 peer-checked:opacity-100 transition-opacity" />
                        <div className="relative h-20 md:h-24 flex flex-col items-center justify-center p-3 rounded-2xl border border-white/10 bg-black/40 text-center peer-checked:bg-gradient-to-br peer-checked:from-purple-600 peer-checked:to-blue-600 peer-checked:border-purple-400/50 hover:bg-white/5 transition-all shadow-inner">
                          <span className="font-black text-white text-lg md:text-xl tracking-tight mb-0.5">{s.name}</span>
                          <span className="text-[10px] uppercase font-bold text-white/50 peer-checked:text-white/80 tracking-widest">{s.full}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-5">
                    <h2 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tighter">What year are you?</h2>
                    <p className="text-white/50 text-sm">Freshman Pods and Senior Dinners rely on this.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    {years.map((y) => (
                      <label key={y} className="cursor-pointer relative group/btn">
                        <input type="radio" name="year" value={y} onChange={() => { setYear(y); setTimeout(handleNext, 300); }} className="peer sr-only" required />
                        <div className="absolute inset-0 bg-blue-500/20 rounded-xl blur-sm opacity-0 peer-checked:opacity-100 transition-opacity" />
                        <div className="relative flex items-center justify-center py-3 px-4 rounded-xl border border-white/10 bg-black/40 text-center peer-checked:bg-blue-600 peer-checked:border-blue-400 hover:bg-white/5 transition-all shadow-inner">
                          <span className="text-sm font-bold text-white tracking-wide">{y}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-5">
                    <h2 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tighter">Set your social battery</h2>
                    <p className="text-white/50 text-sm">Are you looking to listen or looking to lead?</p>
                  </div>
                  <div className="px-4 py-8 bg-white/5 rounded-2xl border border-white/10">
                    <input 
                      type="range" 
                      min="0" max="100" 
                      value={socialBattery}
                      onChange={(e) => setSocialBattery(e.target.value)}
                      className="w-full h-3 bg-white/10 rounded-lg appearance-none cursor-pointer accent-orange" 
                    />
                    <div className="flex justify-between text-xs font-bold text-white/40 uppercase tracking-widest mt-6">
                      <span className={Number(socialBattery) < 33 ? "text-orange" : ""}>Introverted</span>
                      <span className={Number(socialBattery) >= 33 && Number(socialBattery) < 66 ? "text-orange" : ""}>Ambivert</span>
                      <span className={Number(socialBattery) >= 66 ? "text-orange" : ""}>Extroverted</span>
                    </div>
                  </div>
                  <button onClick={handleNext} type="button" className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 rounded-xl transition-colors text-sm">Continue</button>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div 
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-5">
                    <h2 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tighter">Pick your core interests</h2>
                    <p className="text-white/50 text-sm">Select up to 3 topics you love talking about.</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 md:gap-3">
                    {allInterests.map((interest) => {
                      const isSelected = interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggleInterest(interest)}
                          className={clsx(
                            "px-6 py-3 rounded-full border text-sm font-bold transition-all",
                            isSelected 
                              ? "bg-green-500/20 border-green-400 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.2)]" 
                              : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/30"
                          )}
                        >
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-5">
                    <button onClick={handleNext} type="button" className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 rounded-xl transition-colors text-sm">Continue</button>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div 
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-5">
                    <h2 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tighter">Final details</h2>
                    <p className="text-white/50 text-sm">Any dietary restrictions for routing?</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {allDietary.map((diet) => {
                      const isSelected = dietary.includes(diet);
                      return (
                        <button
                          key={diet}
                          type="button"
                          onClick={() => toggleDietary(diet)}
                          className={clsx(
                            "px-4 py-2 rounded-xl border text-xs font-bold transition-all uppercase tracking-widest",
                            isSelected 
                              ? "bg-rose-500/20 border-rose-400 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.2)]" 
                              : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-white/30"
                          )}
                        >
                          {diet}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl mb-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Women-Only Tables</h4>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest">For safety & comfort</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={womenOnly} onChange={() => setWomenOnly(!womenOnly)} />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                      </label>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading || !school || !year}
                      className="w-full flex items-center justify-center space-x-2 bg-white text-black hover:bg-gray-200 font-black py-4 px-6 rounded-2xl transition-all disabled:opacity-30 disabled:cursor-not-allowed group relative overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                    >
                      <span className="relative z-10 text-base md:text-lg">{loading ? "Saving Profile..." : "Enter Dashboard"}</span>
                      {!loading && <Check className="w-5 h-5 relative z-10 group-hover:scale-110 transition-transform" />}
                    </button>
                  </div>
                </motion.div>
              )}
              {step === 6 && (
                <motion.div 
                  key="step6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-8"
                >
                  <div className="w-16 h-16 mb-6 relative">
                    <div className="absolute inset-0 border-4 border-orange/30 border-t-orange rounded-full animate-spin" />
                    <div className="absolute inset-2 border-4 border-purple-500/30 border-b-purple-500 rounded-full animate-[spin_2s_linear_infinite_reverse]" />
                    <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-orange animate-pulse" />
                  </div>
                  <h2 className="text-2xl font-black text-white mb-2 tracking-tighter">AI Profiling Active</h2>
                  
                  <div className="h-12 flex items-center justify-center text-center">
                    <AnimatePresence mode="wait">
                      {loadingPhase === 0 && <motion.p key="0" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-white/60 text-sm font-mono">[Syncing with AUI Canvas API...]</motion.p>}
                      {loadingPhase === 1 && <motion.p key="1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-white/60 text-sm font-mono">[Mapping semantic similarity nodes...]</motion.p>}
                      {loadingPhase === 2 && <motion.p key="2" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }} className="text-green-400 font-bold uppercase tracking-widest text-xs">Neural Profile Constructed</motion.p>}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </motion.div>
    </main>
  );
}
