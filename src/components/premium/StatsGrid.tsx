import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

type Stat = { value: number; suffix?: string; prefix?: string; label: string };

export function StatsGrid({ stats, className = "" }: { stats: Stat[]; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className={`grid grid-cols-2 md:grid-cols-4 gap-8 ${className}`}>
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: i * 0.15 }}
          className="text-center group"
        >
          <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:text-violet-400 transition-colors">
            {s.prefix}<Counter value={s.value} active={inView} />{s.suffix}
          </div>
          <div className="text-sm text-slate-400">{s.label}</div>
        </motion.div>
      ))}
    </div>
  );
}

function Counter({ value, active }: { value: number; active: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = Date.now();
    const tick = () => {
      const t = Math.min((Date.now() - start) / 2000, 1);
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(tick);
    };
    tick();
  }, [active, value]);
  return <>{n.toLocaleString("it-IT")}</>;
}
