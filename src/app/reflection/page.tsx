"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Star, Check, Send, Mic } from "lucide-react";
import clsx from "clsx";

export default function ReflectionPage() {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [sitAgain, setSitAgain] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [reflectionText, setReflectionText] = useState("");

  useEffect(() => {
    if (isRecording) {
      const textToType = "Honestly, the dilemma debate got heated but it was really respectful. Good food for thought. I'd sit with Youssef again.";
      let i = 0;
      setReflectionText("");
      
      // Initial pause before transcribing
      const initialDelay = setTimeout(() => {
        const timer = setInterval(() => {
          setReflectionText((prev) => prev + textToType.charAt(i));
          i++;
          if (i === textToType.length) {
            clearInterval(timer);
            setTimeout(() => setIsRecording(false), 1000);
          }
        }, 30);
        return () => clearInterval(timer);
      }, 800);
      
      return () => clearTimeout(initialDelay);
    }
  }, [isRecording]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || sitAgain === null) return;
    
    setLoading(true);
    setTimeout(() => {
      router.push("/admin");
    }, 1000);
  };

  return (
    <main className="flex-1 flex flex-col px-6 py-8 max-w-2xl mx-auto w-full animate-fade-in pb-24">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-black text-white mb-2">Dinner&apos;s Done</h1>
        <p className="text-white/60">Take 60 seconds to reflect. This helps the AI make better matches.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
          <h2 className="text-center text-lg font-bold text-white mb-6">How was the table experience?</h2>
          <div className="flex justify-center space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
              >
                <Star 
                  className={clsx(
                    "w-10 h-10 transition-colors",
                    (hoverRating || rating) >= star 
                      ? "fill-orange text-orange drop-shadow-[0_0_8px_rgba(255,140,0,0.8)]" 
                      : "fill-transparent text-white/20"
                  )} 
                />
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm">
          <h2 className="text-lg font-bold text-white mb-4">Would you sit with this exact group again?</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setSitAgain(true)}
              className={clsx(
                "py-3 px-4 rounded-xl border transition-all font-medium flex items-center justify-center space-x-2",
                sitAgain === true
                  ? "bg-orange/20 border-orange text-orange"
                  : "bg-navy/50 border-white/10 text-white/70 hover:bg-white/5"
              )}
            >
              {sitAgain === true && <Check className="w-4 h-4 mr-1" />}
              <span>Yes</span>
            </button>
            <button
              type="button"
              onClick={() => setSitAgain(false)}
              className={clsx(
                "py-3 px-4 rounded-xl border transition-all font-medium flex items-center justify-center space-x-2",
                sitAgain === false
                  ? "bg-white/10 border-white/40 text-white"
                  : "bg-navy/50 border-white/10 text-white/70 hover:bg-white/5"
              )}
            >
              {sitAgain === false && <Check className="w-4 h-4 mr-1" />}
              <span>Not really</span>
            </button>
          </div>
        </section>

        <section className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Name someone from the table you&apos;d now say hi to on campus. <span className="text-white/40 font-normal">(Optional)</span>
            </label>
            <input 
              type="text" 
              placeholder="e.g. Youssef"
              className="w-full bg-navy/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-orange focus:border-transparent" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2 flex items-center justify-between">
              <span>Any other thoughts? <span className="text-white/40 font-normal">(Optional)</span></span>
              {!isRecording ? (
                <button 
                  type="button"
                  onClick={() => setIsRecording(true)}
                  className="flex items-center text-[10px] uppercase tracking-widest text-orange/80 hover:text-orange bg-orange/10 px-2 py-1 rounded-md border border-orange/20 transition-colors"
                >
                  <Mic className="w-3 h-3 mr-1" /> Voice Note
                </button>
              ) : (
                <span className="flex items-center text-[10px] uppercase tracking-widest text-red-400 bg-red-500/10 px-2 py-1 rounded-md border border-red-500/20">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-1.5" /> Recording...
                </span>
              )}
            </label>
            <div className="relative">
              <textarea 
                rows={3}
                value={reflectionText}
                onChange={(e) => setReflectionText(e.target.value)}
                placeholder="The conversation about life after graduation was really insightful..."
                className={clsx(
                  "w-full bg-[#05050a]/80 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-orange focus:border-transparent resize-none transition-all border",
                  isRecording ? "border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.1)]" : "border-white/10"
                )} 
              />
              {isRecording && (
                <div className="absolute right-3 bottom-3">
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 2, 1].map((bar, i) => (
                      <div 
                        key={i} 
                        className="w-1 bg-red-500 rounded-full animate-[pulse_1s_ease-in-out_infinite]"
                        style={{ height: `${bar * 6}px`, animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <div className="pt-4">
          <button
            type="submit"
            disabled={rating === 0 || sitAgain === null || loading}
            className="w-full flex items-center justify-center space-x-2 bg-orange hover:bg-orange/90 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-lg shadow-orange/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{loading ? "Saving Reflection..." : "Submit Reflection"}</span>
            {!loading && <Send className="w-4 h-4 ml-1" />}
          </button>
        </div>
      </form>
    </main>
  );
}
