import { motion } from "framer-motion";

export function AnimatedBorder({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-2xl p-px overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        style={{ background: "conic-gradient(from 0deg, #8B5CF6, #EC4899, #F59E0B, #10B981, #8B5CF6)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative rounded-2xl bg-slate-900 p-6">
        {children}
      </div>
    </div>
  );
}
