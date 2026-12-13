import { motion } from "framer-motion";

export function GlowOrb({ color = "#8B5CF6", size = 400, x = "50%", y = "50%", className = "" }: { color?: string; size?: number; x?: string; y?: string; className?: string }) {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none blur-[80px] ${className}`}
      style={{ width: size, height: size, left: x, top: y, background: color, transform: "translate(-50%, -50%)" }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
