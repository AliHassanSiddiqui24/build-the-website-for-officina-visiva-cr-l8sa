type Feature = { icon: string; title: string; body: string };

export default function FeatureGrid({ eyebrow, title, sub, features }: {
  eyebrow?: string;
  title: string;
  sub?: string;
  features: Feature[];
}) {
  return (
    <section id="features" className="bg-[var(--c-surface)] py-24 text-[var(--c-ink)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow && (
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--c-accent)]">{eyebrow}</span>
          )}
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
            {title}
          </h2>
          {sub && <p className="mt-4 text-lg text-[var(--c-ink-muted)]">{sub}</p>}
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl bg-[var(--c-bg)] p-6 transition-transform hover:-translate-y-1">
              <span className="text-3xl" aria-hidden>{f.icon}</span>
              <h3 className="mt-4 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-[var(--c-ink-muted)]">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
