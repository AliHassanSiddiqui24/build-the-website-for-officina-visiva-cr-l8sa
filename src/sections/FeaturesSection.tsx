import { motion } from "framer-motion";
import { Section, SectionTitle } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { type LucideIcon } from "lucide-react";

type Feature = { icon: LucideIcon; title: string; description: string };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export function FeaturesSection({ title = "Le Nostre Feature", subtitle, features, columns = 3 }: { title?: string; subtitle?: string; features: Feature[]; columns?: 2 | 3 | 4 }) {
  const cols = columns === 2 ? "md:grid-cols-2" : columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <Section dark>
      <SectionTitle subtitle={subtitle}>{title}</SectionTitle>
      <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }} className={"grid grid-cols-1 " + cols + " gap-6"}>
        {features.map((f) => (
          <motion.div key={f.title} variants={item}>
            <motion.div whileHover={{ scale: 1.03, y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              <SpotlightCard className="h-full">
                <f.icon className="size-10 text-violet-400 mb-4" />
                <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.description}</p>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
