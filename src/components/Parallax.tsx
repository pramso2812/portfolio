"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Pixels of vertical travel across the element's scroll range. Negative moves up. */
  offset?: number;
}

/**
 * Translates its children vertically as it moves through the viewport,
 * creating a layered parallax effect. No-op under reduced motion.
 */
export default function Parallax({
  children,
  className = "",
  offset = 80,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: reduceMotion ? 0 : y }}>{children}</motion.div>
    </div>
  );
}
