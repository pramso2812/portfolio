"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-32 relative">
      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">
            {t.experience.label}
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-16">
            {t.experience.heading1}
            <br />
            <span className="text-muted">{t.experience.heading2}</span>
          </h3>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[11px] top-0 bottom-0 w-px bg-linear-to-b from-accent via-border to-transparent" />

          {t.experience.items.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.15 }}
              className="relative pl-12 pb-10"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-[23px] h-[23px] rounded-full border-2 border-accent bg-background flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-accent" />
              </div>

              <div className="p-8 rounded-2xl border border-border bg-surface/30 backdrop-blur-sm hover:border-accent/30 transition-colors duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                  <h4 className="text-xl font-semibold">{exp.role}</h4>
                  <span className="text-sm text-accent font-mono mt-1 sm:mt-0 sm:text-right shrink-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-muted mb-6">{exp.company}</p>

                <ul className="space-y-3">
                  {exp.highlights.map((highlight, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{
                        duration: 0.5,
                        delay: 0.4 + index * 0.15 + i * 0.08,
                      }}
                      className="flex items-start gap-3 text-muted"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
