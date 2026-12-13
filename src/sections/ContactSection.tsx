import { motion } from "framer-motion";
import { Section, SectionTitle } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MapPinIcon, PhoneIcon, MailIcon } from "lucide-react";
import { useState } from "react";

export function ContactSection({ title = "Contattaci", subtitle, info }: { title?: string; subtitle?: string; info?: { address?: string; phone?: string; email?: string } }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setLoading(true); setTimeout(() => { setSent(true); setLoading(false); }, 1000); };
  return (
    <Section id="contatti">
      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <SectionTitle className="text-left">{title}</SectionTitle>
          {subtitle && <p className="text-slate-400 mb-8">{subtitle}</p>}
          <div className="space-y-4">
            {info?.address && <div className="flex items-center gap-3"><MapPinIcon className="size-5 text-violet-400 shrink-0" /><span className="text-slate-300">{info.address}</span></div>}
            {info?.phone && <div className="flex items-center gap-3"><PhoneIcon className="size-5 text-violet-400 shrink-0" /><span className="text-slate-300">{info.phone}</span></div>}
            {info?.email && <div className="flex items-center gap-3"><MailIcon className="size-5 text-violet-400 shrink-0" /><span className="text-slate-300">{info.email}</span></div>}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          {sent ? (
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-8 text-center"><p className="text-lg font-semibold text-emerald-400">✓ Messaggio inviato!</p></div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <div className="grid sm:grid-cols-2 gap-4"><Input placeholder="Nome" required /><Input placeholder="Email" type="email" required /></div>
              <Input placeholder="Telefono" />
              <textarea placeholder="Il tuo messaggio..." className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none min-h-[100px] resize-y focus:border-violet-500/50" />
              <Button type="submit" className="w-full" disabled={loading}>{loading ? "Invio..." : "Invia messaggio"}</Button>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
}
