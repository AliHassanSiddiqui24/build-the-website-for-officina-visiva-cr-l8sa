import { motion } from "framer-motion";

export function HoverRevealCard({ image, title, description, className = "" }: { image: string; title: string; description: string; className?: string }) {
  return (
    <motion.div
      whileHover="hover"
      className={`group relative h-80 rounded-2xl overflow-hidden cursor-pointer ${className}`}
    >
      <img src={image} alt={title} crossOrigin="anonymous" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
        <motion.p
          className="text-sm text-slate-300 overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          variants={{ hover: { height: "auto", opacity: 1 } }}
          transition={{ duration: 0.3 }}
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
}
