import { motion } from "framer-motion";
import { Section, SectionTitle } from "@/components/ui/Section";
import { Avatar } from "@/components/ui/Avatar";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type Testimonial = { name: string; role: string; text: string; rating?: number };
const container = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } };
const item = { hidden: { opacity: 0, y: 30, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } } };

export function TestimonialsSection({ title = "Testimonianze", subtitle, testimonials }: { title?: string; subtitle?: string; testimonials: Testimonial[] }) {
  return (
    <Section>
      <SectionTitle subtitle={subtitle}>{title}</SectionTitle>
      <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <motion.div key={t.name} variants={item}>
            <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300 }}>
              <SpotlightCard className="h-full">
                {t.rating && <div className="flex gap-1 mb-4">{Array.from({ length: t.rating }).map((_, j) => <span key={j} className="text-amber-400">★</span>)}</div>}
                <p className="text-slate-300 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
                  <Avatar name={t.name} size="sm" />
                  <div><p className="text-sm font-medium text-white">{t.name}</p><p className="text-xs text-slate-500">{t.role}</p></div>
                </div>
              </SpotlightCard>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
