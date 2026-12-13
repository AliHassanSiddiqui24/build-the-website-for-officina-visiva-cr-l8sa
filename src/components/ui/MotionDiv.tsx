import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

const fadeUp: Variants = { hidden: { opacity: 0, y: 30 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" } }) };
const scaleIn: Variants = { hidden: { opacity: 0, scale: 0.9 }, visible: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: i * 0.1, duration: 0.4 } }) };
const slideLeft: Variants = { hidden: { opacity: 0, x: 40 }, visible: (i: number) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.5 } }) };
const slideRight: Variants = { hidden: { opacity: 0, x: -40 }, visible: (i: number) => ({ opacity: 1, x: 0, transition: { delay: i * 0.1, duration: 0.5 } }) };
const animations = { fadeUp, scaleIn, slideLeft, slideRight };

export function MotionDiv({ children, className, animation = "fadeUp", index = 0 }: { children: ReactNode; className?: string; animation?: keyof typeof animations; index?: number }) {
  return <motion.div variants={animations[animation]} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} custom={index} className={cn(className)}>{children}</motion.div>;
}

export function StaggerContainer({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className={cn(className)}>{children}</motion.div>;
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }} className={cn(className)}>{children}</motion.div>;
}
