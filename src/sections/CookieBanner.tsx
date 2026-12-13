import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { if (!localStorage.getItem("cookie-consent")) setVisible(true); }, []);
  const accept = () => { localStorage.setItem("cookie-consent", "accepted"); setVisible(false); };
  const reject = () => { localStorage.setItem("cookie-consent", "rejected"); setVisible(false); };
  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }} transition={{ type: "spring", stiffness: 200, damping: 25 }} className="fixed bottom-0 left-0 right-0 z-50 p-4">
          <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur-lg p-4 md:p-6 flex flex-col md:flex-row items-center gap-4 shadow-2xl">
            <p className="text-sm text-slate-300 flex-1">Questo sito utilizza cookie. Consulta la nostra <a href="#" className="text-violet-400 hover:underline">Cookie Policy</a>.</p>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="ghost" onClick={reject}>Rifiuta</Button>
              <Button size="sm" onClick={accept}>Accetta</Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
