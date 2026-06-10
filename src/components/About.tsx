"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const stats = [
    { label: t.about.stats.experience, value: t.about.stats.experienceValue },
    { label: t.about.stats.degree, value: t.about.stats.degreeValue },
    { label: t.about.stats.university, value: t.about.stats.universityValue },
    { label: t.about.stats.focus, value: t.about.stats.focusValue },
  ];

  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">
            {t.about.label}
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-12">
            {t.about.heading1}
            <br />
            <span className="text-muted">{t.about.heading2}</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-muted leading-relaxed">{t.about.p1}</p>
            <p className="text-muted leading-relaxed">{t.about.p2}</p>
            <p className="text-muted leading-relaxed">{t.about.p3}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="p-6 rounded-2xl border border-border bg-surface/50 backdrop-blur-sm"
              >
                <p className="text-2xl font-bold text-foreground mb-1">
                  {item.value}
                </p>
                <p className="text-sm text-muted">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
