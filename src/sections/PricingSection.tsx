import { motion } from "framer-motion";
import { Section, SectionTitle } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CheckIcon, XIcon } from "lucide-react";
import { useState } from "react";

type Plan = { name: string; monthly: number; yearly: number; features: string[]; excluded?: string[]; featured?: boolean };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const item = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export function PricingSection({ title = "Prezzi", subtitle, plans }: { title?: string; subtitle?: string; plans: Plan[] }) {
  const [yearly, setYearly] = useState(false);
  return (
    <Section dark id="prezzi">
      <SectionTitle subtitle={subtitle}>{title}</SectionTitle>
      <div className="flex items-center justify-center gap-3 mb-12">
        <span className={"text-sm " + (!yearly ? "text-white" : "text-slate-500")}>Mensile</span>
        <button onClick={() => setYearly(!yearly)} className={"relative w-12 h-6 rounded-full transition-colors " + (yearly ? "bg-violet-600" : "bg-slate-700")}>
          <motion.div layout className={"absolute top-0.5 left-0.5 size-5 rounded-full bg-white " + (yearly ? "translate-x-6" : "")} />
        </button>
        <span className={"text-sm " + (yearly ? "text-white" : "text-slate-500")}>Annuale <span className="text-emerald-400 text-xs">-20%</span></span>
      </div>
      <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((p) => (
          <motion.div key={p.name} variants={item}>
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }} className={"relative rounded-2xl border p-8 h-full " + (p.featured ? "border-violet-500 bg-violet-500/10 scale-105 shadow-2xl shadow-violet-500/20" : "border-white/10 bg-white/[0.03]")}>
              {p.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-violet-600 px-4 py-1 text-xs font-semibold text-white">Più popolare</div>}
              <h3 className="text-xl font-semibold text-white">{p.name}</h3>
              <div className="mt-4"><motion.span key={yearly ? "y" : "m"} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold text-white">€{yearly ? p.yearly : p.monthly}</motion.span><span className="text-slate-400">/{yearly ? "anno" : "mese"}</span></div>
              <ul className="mt-6 space-y-3">
                {p.features.map(f => <li key={f} className="flex items-center gap-2 text-sm text-slate-300"><CheckIcon className="size-4 text-emerald-400 shrink-0" />{f}</li>)}
                {p.excluded?.map(f => <li key={f} className="flex items-center gap-2 text-sm text-slate-500"><XIcon className="size-4 shrink-0" />{f}</li>)}
              </ul>
              <Button className="w-full mt-8" variant={p.featured ? "primary" : "secondary"}>Scegli {p.name}</Button>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
