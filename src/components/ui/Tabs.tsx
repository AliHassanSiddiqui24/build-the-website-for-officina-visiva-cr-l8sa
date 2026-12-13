import { cn } from "@/lib/utils";
import { useState, type ReactNode } from "react";

type Tab = { label: string; content: ReactNode };

export function Tabs({ tabs, defaultValue, value, onValueChange, children, className }: { tabs?: Tab[]; defaultValue?: string; value?: string; onValueChange?: (val: string) => void; children?: ReactNode; className?: string }) {
  const [active, setActive] = useState(0);
  if (tabs && tabs.length > 0) {
    return (
      <div className={className}>
        <div className="flex gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
          {tabs.map((tab, i) => (
            <button key={tab.label} type="button" onClick={() => setActive(i)}
              className={cn("flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all",
                i === active ? "bg-primary-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-white/5"
              )}>{tab.label}</button>
          ))}
        </div>
        <div className="mt-4">{tabs[active]?.content}</div>
      </div>
    );
  }
  return <div className={className}>{children}</div>;
}

export function TabsList({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex gap-1 rounded-xl border border-white/10 bg-white/5 p-1", className)}>{children}</div>;
}

export function TabsTrigger({ value, children, className, onClick }: { value?: string; children: ReactNode; className?: string; onClick?: () => void }) {
  return <button type="button" onClick={onClick} className={cn("flex-1 rounded-lg px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors", className)}>{children}</button>;
}

export function TabsContent({ value, children, className }: { value?: string; children: ReactNode; className?: string }) {
  return <div className={cn("mt-4", className)}>{children}</div>;
}
