import { useState } from "react";
import { motion } from "framer-motion";

export function FlipCard({ front, back, className = "" }: { front: React.ReactNode; back: React.ReactNode; className?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={`group perspective-[1000px] cursor-pointer ${className}`} onClick={() => setFlipped(!flipped)} style={{ perspective: "1000px" }}>
      <motion.div
        className="relative w-full h-full"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-0 rounded-2xl bg-slate-800 border border-white/10 p-6 backface-hidden" style={{ backfaceVisibility: "hidden" }}>
          {front}
        </div>
        <div className="absolute inset-0 rounded-2xl bg-slate-800 border border-white/10 p-6" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          {back}
        </div>
      </motion.div>
    </div>
  );
}
