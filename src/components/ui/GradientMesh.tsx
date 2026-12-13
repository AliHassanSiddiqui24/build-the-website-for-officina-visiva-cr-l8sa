import { cn } from "@/lib/utils";

export function GradientMesh({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] animate-[mesh-move_20s_ease-in-out_infinite]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary-500/20 blur-[120px]" />
        <div className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full bg-accent-500/15 blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full bg-primary-700/20 blur-[100px]" />
      </div>
    </div>
  );
}
