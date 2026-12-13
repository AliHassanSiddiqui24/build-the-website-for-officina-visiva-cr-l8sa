import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

type AccordionItem = { title: string; content: ReactNode };

export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <div className={cn("space-y-2", className)}>
      {items.map((item, i) => (
        <div key={item.title} className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
          <button type="button" onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white hover:bg-white/5 transition-colors">
            {item.title}
            <ChevronDownIcon className={cn("size-4 text-slate-400 transition-transform duration-300", openIndex === i && "rotate-180")} />
          </button>
          <div className={cn("overflow-hidden transition-all duration-300", openIndex === i ? "max-h-96 pb-4 px-5" : "max-h-0")}>
            <div className="text-sm text-slate-400 leading-relaxed">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
