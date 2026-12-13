import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";

type NavLink = { label: string; href: string };

export function NavBar({ brand = "Brand", links, ctaText = "Contattaci" }: { brand?: string; links: NavLink[]; ctaText?: string }) {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.9]);

  return (
    <>
      <motion.nav style={{ backgroundColor: useTransform(bgOpacity, v => "rgba(2,6,23," + v + ")") }} className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b border-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <motion.a href="#" className="text-xl font-bold text-white" whileHover={{ scale: 1.05 }}>{brand}</motion.a>
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => <motion.a key={l.label} href={l.href} whileHover={{ y: -1 }} className="text-sm text-slate-300 hover:text-white transition-colors">{l.label}</motion.a>)}
          </div>
          <div className="hidden md:block"><Button size="sm">{ctaText}</Button></div>
          <button className="md:hidden text-white" onClick={() => setOpen(true)}><MenuIcon className="size-6" /></button>
        </div>
      </motion.nav>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8 md:hidden">
          {links.map((l, i) => <motion.a key={l.label} href={l.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} onClick={() => setOpen(false)} className="text-2xl font-semibold text-white">{l.label}</motion.a>)}
          <Button onClick={() => setOpen(false)}>{ctaText}</Button>
          <button className="absolute top-4 right-4 text-white" onClick={() => setOpen(false)}><XIcon className="size-6" /></button>
        </motion.div>
      )}
    </>
  );
}
