import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function CircularProgress({ value, max = 100, size = 120, label, color = "#8B5CF6", className = "" }: { value: number; max?: number; size?: number; label?: string; color?: string; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const pct = value / max;
  return (
    <div ref={ref} className={`flex flex-col items-center gap-2 ${className}`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={8} />
        <motion.circle
          cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round"
          initial={{ strokeDasharray: circ, strokeDashoffset: circ }}
          animate={inView ? { strokeDashoffset: circ * (1 - pct) } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center" style={{ width: size, height: size }}>
        <span className="text-2xl font-bold text-white">{value}%</span>
      </div>
      {label && <span className="text-sm text-slate-400">{label}</span>}
    </div>
  );
}
