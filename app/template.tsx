"use client";
import { motion } from "framer-motion";
import { motionTokens } from "@/lib/utils";

/** Soft page transition — re-mounts on every route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: motionTokens.ease }}>
      {children}
    </motion.div>
  );
}
