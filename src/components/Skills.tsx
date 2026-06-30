"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import TiltCard from "./TiltCard";
import { useLanguage } from "@/i18n/LanguageContext";

const skillCategories = [
  {
    key: "frontend",
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "TailwindCSS",
    ],
  },
  {
    key: "backend",
    title: "Backend",
    skills: ["Supabase", "REST APIs", "PostgreSQL"],
  },
  {
    key: "tools",
    title: "Tools",
    skills: ["Docker", "Git", "Figma", "Postman", "Power Apps", "Power Automate"],
  },
  {
    key: "other",
    title: "Other",
    skills: ["System Analysis", "Business Analysis", "Python"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-32 relative">
      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">
            {t.skills.label}
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-16">
            {t.skills.heading1}
            <br />
            <span className="text-muted">{t.skills.heading2}</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIndex * 0.15 }}
            >
              <TiltCard
                intensity={6}
                className="group relative h-full p-8 rounded-2xl border border-border bg-surface/30 backdrop-blur-sm hover:border-accent/20 transition-all duration-300 overflow-hidden"
              >
                <h4 className="text-lg font-semibold mb-6 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent group-hover:shadow-[0_0_8px_rgba(59,130,246,0.5)] transition-shadow duration-300" />
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.4,
                        delay: catIndex * 0.15 + skillIndex * 0.05 + 0.3,
                      }}
                      className="px-4 py-2 text-sm rounded-full border border-border bg-background hover:border-accent/50 hover:text-accent hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
