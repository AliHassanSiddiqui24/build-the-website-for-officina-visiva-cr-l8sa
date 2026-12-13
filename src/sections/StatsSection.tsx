import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Section } from "@/components/ui/Section";

type Stat = { value: number; suffix?: string; label: string };

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const step = (now: number) => { const p = Math.min((now - start) / 2000, 1); setCount(Math.floor(p * end)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, [inView, end]);
  return <span ref={ref} className="tabular-nums">{count.toLocaleString("it-IT")}{suffix}</span>;
}

export function StatsSection({ stats }: { stats: Stat[] }) {
  return (
    <Section dark className="bg-gradient-to-r from-violet-950 via-slate-950 to-fuchsia-950">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="text-4xl md:text-5xl font-bold text-white"><Counter end={s.value} suffix={s.suffix} /></div>
            <p className="mt-2 text-sm text-slate-400">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
