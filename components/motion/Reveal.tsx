"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Reveal — the workhorse entrance primitive. A short rise and fade, used for
 * nearly every block so the page unfolds instead of dumping. Pair with
 * <Stagger> to cascade children.
 *
 * PERFORMANCE. This used to animate `filter: blur(6px)` to `blur(0px)` on
 * every block. A blur cannot be composited, so each frame re-rasterised the
 * element and everything behind it, and with 33 Reveals on one page that is
 * what made scrolling stutter. Entrances now animate only opacity and
 * transform, which the compositor handles without repainting. There is no
 * `blur` prop any more, so nobody re-adds the cost out of habit.
 */

const EASE = [0.16, 1, 0.3, 1] as const; // expressive ease-out

type Dir = "up" | "down" | "left" | "right" | "none";

const offset: Record<Dir, { x?: number; y?: number }> = {
  up: { y: 22 },
  down: { y: -22 },
  left: { x: 28 },
  right: { x: -28 },
  none: {},
};

export function Reveal({
  children,
  dir = "up",
  delay = 0,
  duration = 0.5,
  once = false,
  className = "",
}: {
  children: ReactNode;
  dir?: Dir;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset[dir] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "-8% 0px" }}
      // `will-change` is deliberately not set here: 33 promoted layers costs
      // more memory than it saves. The compositor picks these up on its own.
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Stagger — parent that cascades <Stagger.Item> children into view. */
const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE },
  },
};

export function Stagger({
  children,
  className = "",
  once = false,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  once?: boolean;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
