import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

type HeroProps = {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  ctaText?: string;
  ctaSecondary?: string;
  imageUrl?: string;
};

export function HeroSection({ badge, title, highlight, subtitle, ctaText = "Inizia ora", ctaSecondary, imageUrl }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <motion.div animate={{ x: [0, 30, 0], y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
        <motion.div animate={{ x: [0, -25, 0], y: [0, 30, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-fuchsia-600/15 blur-[100px]" />
        <motion.div animate={{ x: [0, 15, 0], y: [0, -15, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-indigo-600/20 blur-[100px]" />
      </div>
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      {imageUrl && (<><img src={imageUrl} alt="" crossOrigin="anonymous" className="absolute inset-0 w-full h-full object-cover opacity-30" /><div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" /></>)}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        {badge && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300 mb-8"><span className="size-2 rounded-full bg-violet-400 animate-pulse" />{badge}</motion.div>}
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, type: "spring", stiffness: 100, damping: 20 }} className="text-5xl md:text-7xl font-heading font-bold text-white tracking-tight">
          {title}{highlight && <><br/><span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-400 bg-clip-text text-transparent">{highlight}</span></>}
        </motion.h1>
        {subtitle && <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">{subtitle}</motion.p>}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">{ctaText}</Button>
          {ctaSecondary && <Button size="lg" variant="secondary">{ctaSecondary}</Button>}
        </motion.div>
      </div>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="h-8 w-5 rounded-full border-2 border-white/20"><motion.div animate={{ y: [0, 6, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity }} className="mx-auto mt-1.5 h-2 w-1 rounded-full bg-white/60" /></div>
      </motion.div>
    </section>
  );
}
