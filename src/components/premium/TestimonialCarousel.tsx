import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Testimonial = { name: string; role: string; text: string; avatar?: string; rating?: number };

export function TestimonialCarousel({ items, className = "" }: { items: Testimonial[]; className?: string }) {
  const [idx, setIdx] = useState(0);
  const t = items[idx % items.length]!;
  return (
    <div className={`relative max-w-2xl mx-auto text-center ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="px-8"
        >
          {t.rating && <div className="flex justify-center gap-1 mb-4">{Array.from({ length: t.rating }, (_, i) => <span key={i} className="text-yellow-400 text-lg">★</span>)}</div>}
          <p className="text-lg md:text-xl text-slate-200 italic leading-relaxed mb-6">"{t.text}"</p>
          <div className="flex items-center justify-center gap-3">
            {t.avatar && <img src={t.avatar} alt={t.name} crossOrigin="anonymous" className="size-10 rounded-full object-cover border-2 border-white/20" />}
            <div className="text-left">
              <p className="font-semibold text-white text-sm">{t.name}</p>
              <p className="text-xs text-slate-400">{t.role}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="flex justify-center gap-2 mt-6">
        {items.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} className={`size-2.5 rounded-full transition-all ${i === idx % items.length ? "bg-violet-500 scale-125" : "bg-slate-600 hover:bg-slate-500"}`} />
        ))}
      </div>
    </div>
  );
}
