"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** 首屏可见内容：不做 opacity 动画，避免移动端闪烁 */
  immediate?: boolean;
}

export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 16,
  immediate = false,
}: MotionRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion || immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
