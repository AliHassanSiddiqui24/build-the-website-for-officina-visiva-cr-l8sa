import { motion } from "framer-motion";

export function GradientText({ children, from = "#8B5CF6", via = "#EC4899", to = "#F59E0B", className = "" }: { children: React.ReactNode; from?: string; via?: string; to?: string; className?: string }) {
  return (
    <motion.span
      className={`bg-clip-text text-transparent ${className}`}
      style={{ backgroundImage: `linear-gradient(90deg, ${from}, ${via}, ${to})`, backgroundSize: "200% 100%" }}
      animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
      transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
    >
      {children}
    </motion.span>
  );
}
