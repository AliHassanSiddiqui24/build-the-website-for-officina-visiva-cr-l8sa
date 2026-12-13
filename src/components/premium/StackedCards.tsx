import { motion } from "framer-motion";

type Card = { title: string; content: string; color?: string };

export function StackedCards({ cards, className = "" }: { cards: Card[]; className?: string }) {
  return (
    <div className={`relative h-64 max-w-md mx-auto ${className}`}>
      {cards.slice(0, 3).map((card, i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-2xl border border-white/10 bg-slate-800 p-6"
          initial={{ y: i * 8, scale: 1 - i * 0.04, opacity: 1 - i * 0.2, rotate: i * -2 }}
          whileHover={i === 0 ? { y: -10, scale: 1.02, rotate: 0 } : undefined}
          style={{ zIndex: cards.length - i }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <h4 className="text-lg font-bold text-white mb-2">{card.title}</h4>
          <p className="text-sm text-slate-400">{card.content}</p>
        </motion.div>
      ))}
    </div>
  );
}
