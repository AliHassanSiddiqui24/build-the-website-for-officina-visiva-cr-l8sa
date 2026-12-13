import { motion } from "framer-motion";

export function FooterSection({ brand = "Brand", description, links = {}, piva }: { brand?: string; description?: string; links?: any; piva?: string }) {
  const toArr = (v: any): string[] => { if (Array.isArray(v)) return v.map(String); if (typeof v === "string") return [v]; return []; };
  let linkEntries: [string, string[]][] = [];
  try {
    if (Array.isArray(links)) {
      linkEntries = links.map((l: any) => {
        if (typeof l === "string") return [l, []] as [string, string[]];
        const title = String(l.title || l.label || l.name || "");
        const items = toArr(l.items || l.links || l.children || []);
        return [title, items] as [string, string[]];
      });
    } else if (links && typeof links === "object") {
      linkEntries = Object.entries(links).map(([k, v]: [string, any]) => [k, toArr(v?.items || v)] as [string, string[]]);
    }
  } catch { linkEntries = []; }
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-16 px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold text-white mb-4">{brand}</h3>
          {description && <p className="text-sm text-slate-400">{description}</p>}
          {piva && <p className="mt-4 text-xs text-slate-500">P.IVA: {piva}</p>}
        </div>
        {linkEntries.map(([title, items]) => (
          <div key={title}>
            <h4 className="text-sm font-semibold text-white mb-4">{title}</h4>
            <ul className="space-y-2">{(Array.isArray(items) ? items : []).map(item => <li key={String(item)}><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">{String(item)}</a></li>)}</ul>
          </div>
        ))}
      </motion.div>
      <div className="mt-12 pt-8 border-t border-white/10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-500">© 2026 {brand}. Tutti i diritti riservati.</p>
      </div>
    </footer>
  );
}
