"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Particles from "./Particles";
import Parallax from "./Parallax";
import MagneticButton from "./MagneticButton";
import { useLanguage } from "@/i18n/LanguageContext";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  const { t } = useLanguage();
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const wideEnough = window.innerWidth >= 768;
    // Avoid the WebGL scene on low-memory devices when the hint is available.
    const memory = (navigator as Navigator & { deviceMemory?: number })
      .deviceMemory;
    const enoughMemory = memory === undefined || memory >= 4;

    if (reduceMotion || !isFinePointer || !wideEnough || !enoughMemory) return;
    setShow3D(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Particles />

      {/* 3D focal object */}
      {show3D && (
        <div className="absolute inset-0 z-0 opacity-70" aria-hidden="true">
          <HeroScene />
        </div>
      )}

      {/* Gradient orbs (parallax) */}
      <Parallax offset={120} className="absolute top-1/4 -left-32 z-0">
        <div className="w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />
      </Parallax>
      <Parallax offset={-120} className="absolute bottom-1/4 -right-32 z-0">
        <div className="w-96 h-96 bg-accent/5 rounded-full blur-[128px]" />
      </Parallax>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
        {/* Profile image placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto mb-8 relative w-28 h-28 sm:w-32 sm:h-32"
        >
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-accent to-blue-400 blur-md opacity-40" />
          <div className="relative w-full h-full rounded-full border border-border bg-surface overflow-hidden flex items-center justify-center">
            {/* Replace this with <Image src="/profile.jpg" ... /> when ready */}
            <span className="text-4xl font-bold text-gradient-animated">
              PS
            </span>
          </div>
          <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-green-400 border-2 border-background" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface/50 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-muted">{t.hero.badge}</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
        >
          {t.hero.title1}
          <br />
          <span className="text-gradient-animated">{t.hero.title2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton>
            <a
              href="#projects"
              className="group relative inline-block px-8 py-3.5 bg-accent text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            >
              <span className="relative z-10">{t.hero.viewProjects}</span>
              <div className="absolute inset-0 bg-linear-to-r from-accent to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="https://canva.link/tfew7in5dkw0ail"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 border border-border text-foreground font-medium rounded-full hover:bg-surface hover:border-muted transition-all duration-300"
            >
              {t.hero.downloadResume}
            </a>
          </MagneticButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-border flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 rounded-full bg-muted" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
