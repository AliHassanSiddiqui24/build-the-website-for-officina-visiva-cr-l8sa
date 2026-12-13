import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

export function Marquee({ children, className, reverse, speed = 30 }: { children: ReactNode; className?: string; reverse?: boolean; speed?: number }) {
  return (
    <div className={cn("overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]", className)}>
      <div className={cn("flex w-max gap-6", reverse ? "animate-[marquee-reverse_var(--duration)_linear_infinite]" : "animate-[marquee_var(--duration)_linear_infinite]")} style={{ "--duration": `${speed}s` } as React.CSSProperties}>
        {children}
        {children}
      </div>
    </div>
  );
}
