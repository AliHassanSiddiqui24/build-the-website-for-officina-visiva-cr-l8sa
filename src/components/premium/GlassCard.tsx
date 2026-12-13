import { motion } from "framer-motion";

export function GlassCard({ children, className = "", hoverScale = 1.02 }: { children: React.ReactNode; className?: string; hoverScale?: number }) {
  return (
    <motion.div
      whileHover={{ scale: hoverScale, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl shadow-black/10 ${className}`}
    >
      {children}
    </motion.div>
  );
}
