import { motion } from "framer-motion";

export function FloatingElements({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  const blobs = [
    { size: 300, color: "bg-violet-500/20", x: "10%", y: "20%", dur: 8 },
    { size: 200, color: "bg-fuchsia-500/15", x: "70%", y: "60%", dur: 10 },
    { size: 250, color: "bg-cyan-500/10", x: "50%", y: "30%", dur: 12 },
  ];
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${b.color}`}
          style={{ width: b.size, height: b.size, left: b.x, top: b.y }}
          animate={{ x: [0, 30, -20, 0], y: [0, -20, 30, 0], scale: [1, 1.1, 0.9, 1] }}
          transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
