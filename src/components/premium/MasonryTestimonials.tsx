import { motion } from "framer-motion";

type Testimonial = { name: string; role: string; text: string; rating?: number };

export function MasonryTestimonials({ items, className = "" }: { items: Testimonial[]; className?: string }) {
  return (
    <div className={`columns-1 md:columns-2 lg:columns-3 gap-4 ${className}`}>
      {items.map((t, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="mb-4 break-inside-avoid rounded-2xl border border-white/10 bg-slate-900/50 p-5 hover:bg-slate-800/50 transition-colors"
        >
          {t.rating && <div className="flex gap-0.5 mb-3">{Array.from({ length: t.rating }, (_, j) => <span key={j} className="text-yellow-400 text-sm">★</span>)}</div>}
          <p className="text-sm text-slate-300 leading-relaxed mb-4">"{t.text}"</p>
          <div>
            <p className="font-medium text-white text-sm">{t.name}</p>
            <p className="text-xs text-slate-500">{t.role}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
