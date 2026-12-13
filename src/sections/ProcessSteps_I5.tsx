type Step = { number: string; title: string; description: string };

export default function ProcessSteps({ eyebrow, title, steps }: {
  eyebrow?: string;
  title: string;
  steps: Step[];
}) {
  return (
    <section className="bg-[var(--c-bg)] py-24 text-[var(--c-ink)]">
      <div className="mx-auto max-w-7xl px-6">
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--c-accent)]">{eyebrow}</span>
        )}
        <h2 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
          {title}
        </h2>
        <ol className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.number} className="relative">
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute left-0 top-6 hidden h-px w-full bg-gradient-to-r from-[var(--c-accent)] to-transparent md:block" />
              )}
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--c-accent)] text-sm font-bold text-[var(--c-bg)]">
                  {s.number}
                </span>
                <h3 className="text-xl font-semibold">{s.title}</h3>
              </div>
              <p className="mt-4 text-[var(--c-ink-muted)]">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
