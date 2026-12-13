import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function CountdownCTA({ title, endDate, buttonText, className = "" }: { title: string; endDate: string; buttonText: string; className?: string }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, new Date(endDate).getTime() - Date.now());
      setTime({ d: Math.floor(diff / 86400000), h: Math.floor(diff / 3600000) % 24, m: Math.floor(diff / 60000) % 60, s: Math.floor(diff / 1000) % 60 });
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [endDate]);
  return (
    <div className={`text-center py-12 ${className}`}>
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">{title}</h2>
      <div className="flex justify-center gap-4 mb-8">
        {Object.entries(time).map(([k, v]) => (
          <div key={k} className="flex flex-col items-center">
            <motion.div key={v} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="text-3xl md:text-4xl font-bold text-white bg-white/10 rounded-xl px-4 py-3 min-w-[60px] backdrop-blur-sm border border-white/10">
              {String(v).padStart(2, "0")}
            </motion.div>
            <span className="text-xs text-slate-400 mt-1 uppercase">{k === "d" ? "Giorni" : k === "h" ? "Ore" : k === "m" ? "Min" : "Sec"}</span>
          </div>
        ))}
      </div>
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="rounded-xl bg-violet-600 px-10 py-4 text-lg font-bold text-white shadow-2xl shadow-violet-500/30">
        {buttonText}
      </motion.button>
    </div>
  );
}
