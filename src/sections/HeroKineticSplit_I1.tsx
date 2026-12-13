import { useSplitTextReveal } from "@/lib/motion";

type CTA = { label: string; href: string };

export default function HeroKineticSplit({ eyebrow, title, subtitle, ctaPrimary, ctaSecondary }: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  ctaPrimary: CTA;
  ctaSecondary?: CTA;
}) {
  useSplitTextReveal("#hero-title", { y: 40, stagger: 0.045 });

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="top" className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden bg-[var(--c-bg)] px-6 py-24 text-[var(--c-ink)]">
      <div className="absolute inset-0 -z-10 opacity-[0.07]" aria-hidden style={{ backgroundImage: "radial-gradient(circle at 20% 20%, var(--c-accent) 0%, transparent 40%), radial-gradient(circle at 80% 70%, var(--c-primary) 0%, transparent 45%)" }} />
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        {eyebrow && (
          <span className="mb-6 inline-flex items-center rounded-full border border-[var(--c-line)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-ink-muted)]">
            {eyebrow}
          </span>
        )}
        <h1 id="hero-title" className="text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl" style={{ fontFamily: "var(--font-heading)" }}>
          {title}
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--c-ink-muted)] md:text-xl" style={{ fontFamily: "var(--font-body)" }}>
          {subtitle}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href={ctaPrimary.href} onClick={(e) => scrollTo(e, ctaPrimary.href)} className="rounded-full bg-[var(--c-accent)] px-7 py-3.5 text-sm font-semibold text-[var(--c-bg)] shadow-lg transition-transform hover:-translate-y-0.5">
            {ctaPrimary.label}
          </a>
          {ctaSecondary && (
            <a href={ctaSecondary.href} onClick={(e) => scrollTo(e, ctaSecondary.href)} className="rounded-full border border-[var(--c-line)] px-7 py-3.5 text-sm font-semibold text-[var(--c-ink)] transition-colors hover:border-[var(--c-ink)]">
              {ctaSecondary.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
