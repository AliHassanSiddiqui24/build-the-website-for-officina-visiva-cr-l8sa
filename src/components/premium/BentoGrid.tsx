import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type BentoItem = { title: string; description: string; icon?: React.ReactNode; className?: string; children?: React.ReactNode };

export function BentoGrid({ items, className = "" }: { items: BentoItem[]; className?: string }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${className}`}>
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -4, scale: 1.01 }}
          className={cn(
            "group rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-colors hover:bg-slate-800/50 hover:border-white/20",
            i === 0 && "md:col-span-2 md:row-span-2",
            item.className
          )}
        >
          {item.icon && <div className="mb-4 text-violet-400">{item.icon}</div>}
          <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
          <p className="text-sm text-slate-400">{item.description}</p>
          {item.children}
        </motion.div>
      ))}
    </div>
  );
}
