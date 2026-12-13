import { useState } from "react";
import { toast, Toaster } from "sonner";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

type LinkItem = { label: string; href: string };
type Group = { heading: string; items: LinkItem[] };

export default function FooterDense({ brand, tagline, links, newsletterLabel, newsletterPlaceholder }: {
  brand: string;
  tagline?: string;
  links: Group[];
  newsletterLabel?: string;
  newsletterPlaceholder?: string;
}) {
  const year = new Date().getFullYear();
  const [submitted, setSubmitted] = useState(false);

  const onSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // This toasted "Iscritto! Ti terremo aggiornato." for an address that was
    // never stored anywhere. Store it, or say it is not connected.
    const form = e.currentTarget;
    const address = String(new FormData(form).get("email") ?? "").trim();
    if (!address) return;
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from("newsletter_subscribers").insert({ email: address });
      if (error) { toast.error("Iscrizione non riuscita. Riprova più tardi."); return; }
      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 1500);
      return;
    }
    toast.error("Le iscrizioni non sono ancora collegate a un archivio.");
  };

  return (
    <footer className="relative border-t border-[var(--c-line)] bg-[var(--c-bg)] text-[var(--c-ink)]">
      <Toaster position="bottom-right" />
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <p className="text-3xl font-extrabold tracking-tight md:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>{brand}</p>
            {tagline && <p className="mt-3 max-w-sm text-sm text-[var(--c-ink-muted)]">{tagline}</p>}
            {newsletterLabel && (
              <form onSubmit={onSubscribe} className="mt-8 flex max-w-sm flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--c-ink-muted)]">
                  {newsletterLabel}
                </label>
                <div className="flex gap-2">
                  <input required type="email" placeholder={newsletterPlaceholder ?? "tu@email.it"} className="flex-1 rounded-full border border-[var(--c-line)] bg-transparent px-4 py-2.5 text-sm text-[var(--c-ink)] outline-none transition-colors focus:border-[var(--c-accent)]" />
                  <button type="submit" disabled={submitted} className="rounded-full bg-[var(--c-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--c-bg)] transition-transform hover:-translate-y-0.5 disabled:opacity-60">
                    {submitted ? "✓" : "→"}
                  </button>
                </div>
              </form>
            )}
          </div>
          {links.map((group) => (
            <div key={group.heading}>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[var(--c-ink-muted)]">{group.heading}</p>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-[var(--c-ink)] transition-colors hover:text-[var(--c-accent)]">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[var(--c-line)]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-xs text-[var(--c-ink-muted)] md:flex-row md:items-center">
          <span>© {year} {brand}. Tutti i diritti riservati.</span>
          <span>Made with care in Italy 🇮🇹</span>
        </div>
      </div>
    </footer>
  );
}
