import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

export function GradientBorder({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative rounded-2xl p-px overflow-hidden", className)}>
      <div className="absolute inset-0 rounded-2xl bg-[conic-gradient(from_var(--angle),#7c3aed,#ec4899,#f59e0b,#7c3aed)] animate-[spin_4s_linear_infinite]" style={{ "--angle": "0deg" } as React.CSSProperties} />
      <div className="relative rounded-2xl bg-slate-950 p-6 md:p-8">{children}</div>
    </div>
  );
}
