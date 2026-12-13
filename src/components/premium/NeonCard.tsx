import { motion } from "framer-motion";

export function NeonCard({ children, color = "#8B5CF6", className = "" }: { children: React.ReactNode; color?: string; className?: string }) {
  return (
    <motion.div
      whileHover={{ boxShadow: `0 0 30px ${color}40, 0 0 60px ${color}20, inset 0 0 30px ${color}10` }}
      className={`rounded-2xl border border-white/10 bg-slate-900/80 p-6 transition-all duration-300 ${className}`}
      style={{ boxShadow: `0 0 0px ${color}00` }}
    >
      {children}
    </motion.div>
  );
}
