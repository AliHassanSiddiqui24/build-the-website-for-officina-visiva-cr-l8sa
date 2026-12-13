import { useState } from "react";
import { motion } from "framer-motion";
import { toast, Toaster } from "sonner";
import { MapPinIcon, PhoneIcon, MailIcon } from "lucide-react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export default function ContactForm({ eyebrow, title, description, address, phone, email }: {
  eyebrow?: string;
  title: string;
  description?: string;
  address?: string;
  phone?: string;
  email?: string;
}) {
  const [submitting, setSubmitting] = useState(false);

  // This form used to wait 800ms and then claim "Messaggio inviato! Ti
  // rispondiamo entro 24 ore." while transmitting nothing at all. Every
  // enquiry a visitor submitted was destroyed, silently, in production.
  //
  // Three real outcomes now, in order of preference. None of them lies.
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    setSubmitting(true);

    // 1. Connected to a database — store the lead.
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from("contact_messages").insert(payload);
      setSubmitting(false);
      if (error) {
        toast.error("Non siamo riusciti a inviare il messaggio. Riprova o scrivici via email.");
        return;
      }
      toast.success("Messaggio inviato! Ti rispondiamo al più presto.");
      form.reset();
      return;
    }

    // 2. Not connected, but the site published an email address — hand the
    //    message to the visitor's mail client. It genuinely gets delivered.
    if (email) {
      const subject = encodeURIComponent(`Richiesta dal sito — ${payload.name}`);
      const body = encodeURIComponent(
        `Nome: ${payload.name}\nEmail: ${payload.email}\nTelefono: ${payload.phone}\n\n${payload.message}`,
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setSubmitting(false);
      toast.success("Apriamo il tuo programma di posta per inviare il messaggio.");
      return;
    }

    // 3. Nowhere to send it. Say so — never claim a message was sent.
    setSubmitting(false);
    toast.error("Il modulo non è ancora collegato. Collega un database o aggiungi un indirizzo email.");
  };

  return (
    <section id="contact" className="bg-[var(--c-bg)] px-6 py-24 text-[var(--c-ink)] md:py-32">
      <Toaster position="bottom-right" theme="dark" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}>
          {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--c-accent)]">{eyebrow}</p>}
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl" style={{ fontFamily: "var(--font-heading)" }}>
            {title}
          </h2>
          {description && <p className="mt-6 max-w-md text-lg text-[var(--c-ink-muted)]">{description}</p>}
          <div className="mt-10 space-y-5">
            {address && (
              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 size-5 shrink-0 text-[var(--c-accent)]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--c-ink-muted)]">Sede</p>
                  <p className="text-sm text-[var(--c-ink)]">{address}</p>
                </div>
              </div>
            )}
            {phone && (
              <div className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 size-5 shrink-0 text-[var(--c-accent)]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--c-ink-muted)]">Telefono</p>
                  <a href={`tel:${phone}`} className="text-sm text-[var(--c-ink)] hover:text-[var(--c-accent)]">{phone}</a>
                </div>
              </div>
            )}
            {email && (
              <div className="flex items-start gap-3">
                <MailIcon className="mt-0.5 size-5 shrink-0 text-[var(--c-accent)]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--c-ink-muted)]">Email</p>
                  <a href={`mailto:${email}`} className="text-sm text-[var(--c-ink)] hover:text-[var(--c-accent)]">{email}</a>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4 rounded-3xl border border-[var(--c-line)] bg-[var(--c-surface)] p-8 md:p-10"
        >
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--c-ink-muted)]">Nome completo</label>
            <input required name="name" className="w-full rounded-xl border border-[var(--c-line)] bg-transparent px-4 py-3 text-sm text-[var(--c-ink)] outline-none transition-colors focus:border-[var(--c-accent)]" placeholder="Il tuo nome" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--c-ink-muted)]">Email</label>
            <input required type="email" name="email" className="w-full rounded-xl border border-[var(--c-line)] bg-transparent px-4 py-3 text-sm text-[var(--c-ink)] outline-none transition-colors focus:border-[var(--c-accent)]" placeholder="tu@email.it" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--c-ink-muted)]">Telefono</label>
            <input name="phone" className="w-full rounded-xl border border-[var(--c-line)] bg-transparent px-4 py-3 text-sm text-[var(--c-ink)] outline-none transition-colors focus:border-[var(--c-accent)]" placeholder="+39 ..." />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--c-ink-muted)]">Messaggio</label>
            <textarea required name="message" rows={4} className="w-full resize-none rounded-xl border border-[var(--c-line)] bg-transparent px-4 py-3 text-sm text-[var(--c-ink)] outline-none transition-colors focus:border-[var(--c-accent)]" placeholder="Raccontaci di cosa hai bisogno" />
          </div>
          <button type="submit" disabled={submitting} className="w-full rounded-xl bg-[var(--c-accent)] px-6 py-3.5 text-sm font-semibold text-[var(--c-bg)] transition-transform hover:-translate-y-0.5 disabled:opacity-60">
            {submitting ? "Invio..." : "Invia messaggio"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
