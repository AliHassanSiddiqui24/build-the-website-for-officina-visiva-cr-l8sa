import { cn } from "@/lib/utils";
import { CheckCircleIcon, XCircleIcon, InfoIcon, XIcon } from "lucide-react";
import { createContext, useCallback, useContext, useState, useEffect, type ReactNode } from "react";

type ToastItem = { id: number; message: string; type: "success" | "error" | "info" };

let toastListeners: Array<(t: ToastItem) => void> = [];

export const toast = {
  success: (msg: string) => toastListeners.forEach(fn => fn({ id: Date.now() + Math.random(), message: msg, type: "success" })),
  error: (msg: string) => toastListeners.forEach(fn => fn({ id: Date.now() + Math.random(), message: msg, type: "error" })),
  info: (msg: string) => toastListeners.forEach(fn => fn({ id: Date.now() + Math.random(), message: msg, type: "info" })),
};

export function Toaster({ position = "bottom-right" }: { position?: string }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const handler = (item: ToastItem) => {
      setToasts(prev => [...prev, item]);
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== item.id)), 4000);
    };
    toastListeners.push(handler);
    return () => {
      toastListeners = toastListeners.filter(fn => fn !== handler);
    };
  }, []);

  const dismiss = (id: number) => setToasts(prev => prev.filter(t => t.id !== id));

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className={cn("pointer-events-auto flex items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur-xl animate-slide-left",
          t.type === "success" ? "border-emerald-500/30 bg-emerald-950/90 text-emerald-200" :
          t.type === "error" ? "border-red-500/30 bg-red-950/90 text-red-200" :
          "border-blue-500/30 bg-slate-900/90 text-slate-200"
        )}>
          {t.type === "success" ? <CheckCircleIcon className="size-4 shrink-0 text-emerald-400" /> :
           t.type === "error" ? <XCircleIcon className="size-4 shrink-0 text-red-400" /> :
           <InfoIcon className="size-4 shrink-0 text-blue-400" />}
          <span className="flex-1 font-medium leading-tight">{t.message}</span>
          <button type="button" onClick={() => dismiss(t.id)} className="text-white/40 hover:text-white transition-colors"><XIcon className="size-3.5" /></button>
        </div>
      ))}
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  return <>{children}<Toaster /></>;
}
export function useToast() { return { toast }; }
