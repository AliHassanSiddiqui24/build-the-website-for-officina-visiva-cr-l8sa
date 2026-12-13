import { motion } from "framer-motion";

export default function CtaSplit({ title, subtitle, ctaLabel, ctaHref }: {
  title: string;
  subtitle?: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="bg-[var(--c-bg)] px-6 py-20 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-3xl bg-[var(--c-accent)] px-8 py-12 text-[var(--c-bg)] md:flex-row md:items-center md:px-14 md:py-16"
      >
        <div className="max-w-xl">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
            {title}
          </h2>
          {subtitle && <p className="mt-3 text-base opacity-80 md:text-lg">{subtitle}</p>}
        </div>
        <a href={ctaHref} onClick={(e) => scrollTo(e, ctaHref)} className="shrink-0 rounded-full bg-[var(--c-bg)] px-8 py-4 text-base font-semibold text-[var(--c-ink)] shadow-lg transition-transform hover:-translate-y-0.5">
          {ctaLabel}
        </a>
      </motion.div>
    </section>
  );
}
