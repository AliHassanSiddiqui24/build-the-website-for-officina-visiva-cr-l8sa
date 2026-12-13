import { cn } from "@/lib/utils";
import { useRef, type ReactNode, type MouseEvent } from "react";

export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouse = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouse}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 p-6 md:p-8 transition-shadow hover:shadow-2xl",
        "before:pointer-events-none before:absolute before:inset-0 before:z-0 before:rounded-2xl before:opacity-0 before:transition-opacity hover:before:opacity-100",
        "before:bg-[radial-gradient(600px_circle_at_var(--x)_var(--y),rgba(139,92,246,0.15),transparent_40%)]",
        className,
      )}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
