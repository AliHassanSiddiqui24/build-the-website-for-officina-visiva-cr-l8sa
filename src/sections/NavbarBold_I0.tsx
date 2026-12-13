type Link = { label: string; href: string };

export default function NavbarBold({ brand, links, ctaLabel, ctaTarget }: {
  brand: string;
  links: Link[];
  ctaLabel: string;
  ctaTarget: string;
}) {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <header className="sticky top-0 z-50 border-b-2 border-[var(--c-ink)] bg-[var(--c-bg)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#top" onClick={(e) => scrollTo(e, "#top")} className="text-sm font-black uppercase tracking-[0.25em] text-[var(--c-ink)]" style={{ fontFamily: "var(--font-heading)" }}>
          {brand}
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => scrollTo(e, l.href)} className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--c-ink)] transition-colors hover:text-[var(--c-accent)]">
              {l.label}
            </a>
          ))}
        </nav>
        <a href={ctaTarget} onClick={(e) => scrollTo(e, ctaTarget)} className="inline-flex items-center justify-center bg-[var(--c-ink)] px-5 py-2 text-xs font-black uppercase tracking-[0.15em] text-[var(--c-bg)] transition-transform hover:-translate-y-0.5">
          {ctaLabel}
        </a>
      </div>
    </header>
  );
}
