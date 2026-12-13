import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function CTASection({ title = "Pronto per iniziare?", subtitle, ctaText = "Inizia ora", ctaSecondary }: { title?: string; subtitle?: string; ctaText?: string; ctaSecondary?: string }) {
  return (
    <Section className="bg-gradient-to-r from-violet-600 to-fuchsia-600">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">{title}</h2>
        {subtitle && <p className="mt-4 text-lg text-white/80">{subtitle}</p>}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-violet-600 hover:bg-white/90">{ctaText}</Button>
          {ctaSecondary && <Button size="lg" variant="ghost" className="border-white/30 text-white hover:bg-white/10">{ctaSecondary}</Button>}
        </div>
      </motion.div>
    </Section>
  );
}
