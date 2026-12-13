import { motion } from "framer-motion";
import * as Lucide from "lucide-react";

type Item = { title: string; description: string; icon?: string; image?: string };

function Icon({ name, className }: { name?: string; className?: string }) {
  if (!name) return null;
  const Comp = (Lucide as unknown as Record<string, React.ComponentType<{ className?: string }>>)[name];
  if (!Comp) return null;
  return <Comp className={className} />;
}

export default function FeaturesBento({ eyebrow, title, items }: {
  eyebrow?: string;
  title: string;
  items: Item[];
}) {
  const featured = items[0];
  const rest = items.slice(1, 5);
  const hasFeaturedImage = !!(featured && typeof featured.image === "string" && featured.image.length > 0);

  return (
    <section id="features" className="bg-[var(--c-bg)] px-6 py-24 text-[var(--c-ink)] md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--c-accent)]">{eyebrow}</p>}
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl" style={{ fontFamily: "var(--font-heading)" }}>
            {title}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="group relative flex flex-col justify-end overflow-hidden rounded-3xl border border-[var(--c-line)] bg-[var(--c-surface)] p-8 md:col-span-2 md:row-span-2 md:p-10 min-h-[20rem]"
            >
              {hasFeaturedImage ? (
                <>
                  <img src={featured.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" crossOrigin="anonymous" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <Icon name={featured.icon} className="relative mb-6 size-10 text-white" />
                  <h3 className="relative mb-3 text-2xl font-bold text-white md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>{featured.title}</h3>
                  <p className="relative max-w-sm text-base text-white/85">{featured.description}</p>
                </>
              ) : (
                <>
                  <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--c-accent)]/20 blur-3xl transition-all group-hover:scale-110" />
                  <Icon name={featured.icon} className="relative mb-6 size-10 text-[var(--c-accent)]" />
                  <h3 className="relative mb-3 text-2xl font-bold md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>{featured.title}</h3>
                  <p className="relative max-w-sm text-base text-[var(--c-ink-muted)]">{featured.description}</p>
                </>
              )}
            </motion.div>
          )}
          {rest.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.05 * (i + 1) }}
              className="flex flex-col justify-between rounded-3xl border border-[var(--c-line)] bg-[var(--c-surface)] p-6 transition-colors hover:border-[var(--c-accent)]/40"
            >
              <Icon name={item.icon} className="mb-4 size-7 text-[var(--c-accent)]" />
              <div>
                <h3 className="mb-1.5 text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>{item.title}</h3>
                <p className="text-sm text-[var(--c-ink-muted)]">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
