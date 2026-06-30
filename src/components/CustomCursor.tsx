"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Custom cursor: a small dot plus a trailing ring that enlarges
 * when hovering interactive elements. Hidden on touch / reduced-motion.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.4 });

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduceMotion || !isFinePointer) return;

    setEnabled(true);

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement;
      setHovering(
        !!target.closest('a, button, input, textarea, [role="button"], .cursor-pointer')
      );
    };
    const leave = () => setHidden(true);
    const enter = () => setHidden(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, [x, y]);

  useEffect(() => {
    if (enabled) document.documentElement.classList.add("has-custom-cursor");
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-90" aria-hidden="true">
      {/* Trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.8 : 1,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ scale: { type: "spring", stiffness: 300, damping: 20 } }}
        className="absolute -ml-4 -mt-4 w-8 h-8 rounded-full border border-accent/60"
      />
      {/* Center dot */}
      <motion.div
        style={{ x, y }}
        animate={{ scale: hovering ? 0 : 1, opacity: hidden ? 0 : 1 }}
        className="absolute -ml-1 -mt-1 w-2 h-2 rounded-full bg-accent"
      />
    </div>
  );
}
