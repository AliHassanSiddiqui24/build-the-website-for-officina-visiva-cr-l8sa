import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { type ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
};

export function Section({ children, className, id, dark }: SectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn(
        "py-16 md:py-24",
        dark ? "bg-slate-950 text-white" : "bg-slate-900 text-white",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </motion.section>
  );
}

export function SectionTitle({ children, className, subtitle }: { children: ReactNode; className?: string; subtitle?: string }) {
  return (
    <div className={cn("mb-12 text-center", className)}>
      <h2 className="text-2xl md:text-3xl font-heading font-bold">{children}</h2>
      {subtitle && <p className="mt-3 text-base text-slate-500 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}
