import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export function GlowingNumber({ value, suffix = "", label, color = "#8B5CF6", className = "" }: { value: number; suffix?: string; label: string; color?: string; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = () => {
      const t = Math.min((Date.now() - start) / 2000, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(tick);
    };
    tick();
  }, [inView, value]);
  return (
    <motion.div ref={ref} className={`text-center ${className}`} whileHover={{ scale: 1.05 }}>
      <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color, textShadow: `0 0 30px ${color}60, 0 0 60px ${color}30` }}>
        {count.toLocaleString("it-IT")}{suffix}
      </div>
      <div className="text-sm text-slate-400">{label}</div>
    </motion.div>
  );
}
