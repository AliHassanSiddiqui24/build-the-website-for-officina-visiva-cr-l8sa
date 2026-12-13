import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "lucide-react";
import { forwardRef, type SelectHTMLAttributes, type ReactNode } from "react";

const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & { options?: { value: string; label: string }[]; children?: ReactNode }>(
  ({ className, options, children, ...props }, ref) => {
    if (options && options.length > 0) {
      return (
        <div className="relative">
          <select ref={ref} className={cn(
            "w-full appearance-none rounded-xl border border-white/10 bg-slate-900 px-4 py-3 pr-10 text-sm text-white outline-none transition-all focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20",
            className
          )} {...props}>
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
        </div>
      );
    }
    return <div className={cn("relative", className)}>{children}</div>;
  },
);
Select.displayName = "Select";

export function SelectTrigger({ children, className, onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className={cn("flex w-full items-center justify-between rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white", className)}>
      {children}
      <ChevronDownIcon className="size-4 text-slate-400" />
    </button>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  return <span>{placeholder ?? "Select an option"}</span>;
}

export function SelectContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-xl border border-white/10 bg-slate-900 p-1 shadow-xl space-y-1 mt-1", className)}>{children}</div>;
}

export function SelectItem({ value, children, className, onClick }: { value: string; children: ReactNode; className?: string; onClick?: () => void }) {
  return <div onClick={onClick} className={cn("cursor-pointer rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors", className)}>{children}</div>;
}

export { Select };
