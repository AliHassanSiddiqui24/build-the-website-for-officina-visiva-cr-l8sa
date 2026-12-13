import { cn } from "@/lib/utils";
import { type ReactNode } from "react";
import { Button } from "./Button";

type HeroFullBleedProps = {
  title: ReactNode;
  subtitle?: string;
  ctaText?: string;
  ctaSecondary?: string;
  onCtaClick?: () => void;
  onSecondaryClick?: () => void;
  imageUrl?: string;
  children?: ReactNode;
  dark?: boolean;
};

export function HeroFullBleed({ title, subtitle, ctaText, ctaSecondary, onCtaClick, onSecondaryClick, imageUrl, children, dark = true }: HeroFullBleedProps) {
  return (
    <section className={cn("relative min-h-[90vh] flex items-center justify-center overflow-hidden", dark ? "bg-slate-950" : "bg-white")}>
      {imageUrl && (
        <div className="absolute inset-0 z-0">
          <img src={imageUrl} alt="" crossOrigin="anonymous" className="h-full w-full object-cover" />
          <div className={cn("absolute inset-0", dark ? "bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950" : "bg-gradient-to-b from-white/60 via-white/40 to-white")} />
        </div>
      )}
      {!imageUrl && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(236,72,153,0.1),transparent_60%)]" />
        </div>
      )}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        <h1 className={cn("text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight animate-fade-up", dark ? "text-white" : "text-slate-900")}>
          {title}
        </h1>
        {subtitle && (
          <p className={cn("mt-6 text-lg md:text-xl max-w-2xl mx-auto animate-fade-up opacity-0", dark ? "text-slate-300" : "text-slate-600")} style={{ animationDelay: "200ms" }}>
            {subtitle}
          </p>
        )}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up opacity-0" style={{ animationDelay: "400ms" }}>
          {ctaText && <Button size="lg" onClick={onCtaClick}>{ctaText}</Button>}
          {ctaSecondary && <Button size="lg" variant="secondary" onClick={onSecondaryClick}>{ctaSecondary}</Button>}
        </div>
        {children}
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className={cn("h-8 w-5 rounded-full border-2", dark ? "border-white/30" : "border-slate-400/40")}>
          <div className={cn("mx-auto mt-1.5 h-2 w-1 rounded-full animate-[fade-down_1.5s_ease-in-out_infinite]", dark ? "bg-white/60" : "bg-slate-500/60")} />
        </div>
      </div>
    </section>
  );
}
