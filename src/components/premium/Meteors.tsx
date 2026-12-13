import { useMemo } from "react";

export function Meteors({ count = 15, className = "" }: { count?: number; className?: string }) {
  const meteors = useMemo(() => Array.from({ length: count }, (_, i) => ({
    id: i, left: Math.random() * 100, delay: Math.random() * 5, dur: Math.random() * 3 + 2, size: Math.random() * 2 + 1,
  })), [count]);
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {meteors.map((m) => (
        <div
          key={m.id}
          className="absolute h-px bg-gradient-to-r from-violet-400 to-transparent animate-meteor"
          style={{
            left: `${m.left}%`, top: "-5%", width: `${m.size * 40}px`,
            animationDelay: `${m.delay}s`, animationDuration: `${m.dur}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes meteor { 0% { transform: translateY(0) translateX(0) rotate(215deg); opacity: 1; } 100% { transform: translateY(150vh) translateX(-50vw) rotate(215deg); opacity: 0; } }
        .animate-meteor { animation: meteor linear infinite; }
      `}</style>
    </div>
  );
}
