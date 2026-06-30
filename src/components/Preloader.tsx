"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Full-screen intro overlay shown on first load.
 * Counts up to 100% then slides away to reveal the page.
 */
export default function Preloader() {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setProgress(100);
      setDone(true);
      return;
    }

    // Lock scroll while the preloader is visible.
    document.body.style.overflow = "hidden";

    let current = 0;
    const interval = setInterval(() => {
      // Ease toward 100 with a touch of randomness for an organic feel.
      current += Math.max(1, Math.round((100 - current) * 0.08));
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => setDone(true), 400);
      }
      setProgress(current);
    }, 90);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-background"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-gradient-animated"
          >
            Petchpram
          </motion.span>

          <div className="mt-8 w-48 h-px bg-border overflow-hidden">
            <motion.div
              className="h-full bg-accent"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="mt-4 font-mono text-sm text-muted tabular-nums">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
