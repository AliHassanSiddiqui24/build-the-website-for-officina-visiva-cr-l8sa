import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export function NumberTicker({ value, suffix = "", prefix = "", duration = 2, className = "" }: { value: number; suffix?: string; prefix?: string; duration?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = () => {
      const elapsed = (Date.now() - start) / (duration * 1000);
      if (elapsed >= 1) { setDisplay(value); return; }
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(Math.round(value * eased));
      requestAnimationFrame(tick);
    };
    tick();
  }, [inView, value, duration]);
  return <span ref={ref} className={className}>{prefix}{display.toLocaleString("it-IT")}{suffix}</span>;
}
