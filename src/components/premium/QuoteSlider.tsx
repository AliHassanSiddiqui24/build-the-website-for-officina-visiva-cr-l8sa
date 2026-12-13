import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Quote = { text: string; author: string; role?: string };

export function QuoteSlider({ quotes, interval = 5000, className = "" }: { quotes: Quote[]; interval?: number; className?: string }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % quotes.length), interval);
    return () => clearInterval(t);
  }, [quotes.length, interval]);
  const q = quotes[idx]!;
  return (
    <div className={`relative overflow-hidden py-8 ${className}`}>
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-6">"{q.text}"</p>
          <footer className="text-sm text-slate-400">— {q.author}{q.role && <span className="text-slate-500">, {q.role}</span>}</footer>
        </motion.blockquote>
      </AnimatePresence>
    </div>
  );
}
