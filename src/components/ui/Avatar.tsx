import { cn } from "@/lib/utils";

export function Avatar({ src, name, size = "md", className }: { src?: string; name: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const sizes = { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-14 text-lg" };
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className={cn("relative flex shrink-0 items-center justify-center rounded-full bg-primary-600 font-semibold text-white overflow-hidden", sizes[size], className)}>
      {src ? <img src={src} alt={name} crossOrigin="anonymous" className="h-full w-full object-cover" /> : initials}
    </div>
  );
}
