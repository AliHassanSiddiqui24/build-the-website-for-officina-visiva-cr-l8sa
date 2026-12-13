import { Section, SectionTitle } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";

export function FAQSection({ title = "FAQ", subtitle, faqs }: { title?: string; subtitle?: string; faqs: { title: string; content: string }[] }) {
  return (
    <Section><div className="max-w-3xl mx-auto"><SectionTitle subtitle={subtitle}>{title}</SectionTitle><Accordion items={faqs} /></div></Section>
  );
}
