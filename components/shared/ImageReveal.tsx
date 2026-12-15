"use client";
import { motion } from "framer-motion";
import { cn, motionTokens } from "@/lib/utils";

/** A curtain-wipe reveal for photographs. */
export default function ImageReveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={{ clipPath: "inset(12% 8% 12% 8%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: motionTokens.durations.slow, ease: motionTokens.ease, delay }}
    >
      {children}
    </motion.div>
  );
}
