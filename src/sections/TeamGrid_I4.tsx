type Member = { name: string; role: string; avatarSrc?: string; bio?: string };

export default function TeamGrid({ title, members }: { title: string; members: Member[] }) {
  return (
    <section className="bg-[var(--c-bg)] py-20 text-[var(--c-ink)]">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-4xl font-extrabold tracking-tight md:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
          {title}
        </h2>
        <ul className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {members.map((m) => (
            <li key={m.name} className="text-center">
              {m.avatarSrc ? (
                <img src={m.avatarSrc} alt="" loading="lazy" className="mx-auto h-28 w-28 rounded-full object-cover" />
              ) : (
                <span className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-[var(--c-accent)] text-2xl font-bold text-[var(--c-bg)]">
                  {m.name[0]}
                </span>
              )}
              <p className="mt-4 font-semibold">{m.name}</p>
              <p className="text-xs uppercase tracking-wider text-[var(--c-ink-muted)]">{m.role}</p>
              {m.bio && <p className="mt-2 text-sm text-[var(--c-ink-muted)]">{m.bio}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
