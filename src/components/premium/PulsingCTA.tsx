import { motion } from "framer-motion";

export function PulsingCTA({ title, subtitle, buttonText, onButtonClick, className = "" }: { title: string; subtitle?: string; buttonText: string; onButtonClick?: () => void; className?: string }) {
  return (
    <div className={`text-center py-16 ${className}`}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">{subtitle}</p>}
      <div className="relative inline-block">
        <motion.div
          className="absolute inset-0 rounded-xl bg-violet-500/40 blur-xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onButtonClick}
          className="relative rounded-xl bg-violet-600 px-10 py-4 text-lg font-bold text-white shadow-2xl shadow-violet-500/30"
        >
          {buttonText}
        </motion.button>
      </div>
    </div>
  );
}
