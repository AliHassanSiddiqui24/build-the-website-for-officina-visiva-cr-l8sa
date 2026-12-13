import { useState } from "react";
import { motion } from "framer-motion";

type Testimonial = { name: string; role: string; text: string; avatar: string };

export function AvatarTestimonials({ items, className = "" }: { items: Testimonial[]; className?: string }) {
  const [active, setActive] = useState(0);
  const t = items[active]!;
  return (
    <div className={`${className}`}>
      <div className="flex justify-center gap-3 mb-8">
        {items.map((item, i) => (
          <motion.button
            key={i}
            onClick={() => setActive(i)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`size-14 rounded-full overflow-hidden border-2 transition-all ${i === active ? "border-violet-500 scale-110 shadow-lg shadow-violet-500/30" : "border-white/10 opacity-50 hover:opacity-80"}`}
          >
            <img src={item.avatar} alt={item.name} crossOrigin="anonymous" className="w-full h-full object-cover" />
          </motion.button>
        ))}
      </div>
      <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center max-w-xl mx-auto">
        <p className="text-lg text-slate-200 italic mb-4">"{t.text}"</p>
        <p className="font-semibold text-white">{t.name}</p>
        <p className="text-sm text-slate-400">{t.role}</p>
      </motion.div>
    </div>
  );
}
