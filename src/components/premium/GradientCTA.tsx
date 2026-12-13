import { motion } from "framer-motion";

export function GradientCTA({ title, subtitle, buttonText, className = "" }: { title: string; subtitle?: string; buttonText: string; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className={`relative overflow-hidden rounded-3xl p-12 md:p-16 text-center ${className}`}
      style={{ background: "linear-gradient(135deg, #7c3aed 0%, #ec4899 50%, #f59e0b 100%)" }}
    >
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{title}</h2>
        {subtitle && <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">{subtitle}</p>}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-xl bg-white px-10 py-4 text-lg font-bold text-slate-900 shadow-2xl hover:bg-slate-50 transition-colors"
        >
          {buttonText}
        </motion.button>
      </div>
    </motion.div>
  );
}
