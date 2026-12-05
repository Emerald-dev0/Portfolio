"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * InkBleed — text that starts faint and slightly low and "bleeds in" as it
 * scrolls into view.
 *
 * It used to animate `filter: blur(3px) saturate(0)` to full colour, and to
 * re-run on every pass, so scrolling back up re-blurred and re-sharpened body
 * copy on the project panels. Both are gone: opacity and transform only, and
 * it plays once. The visual read is the same, the cost is not.
 */
export default function InkBleed({
  children,
  delay = 0,
  duration = 0.9,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      initial={{ opacity: 0.2, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.span>
  );
}
