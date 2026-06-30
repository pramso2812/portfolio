"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import TiltCard from "./TiltCard";
import { useLanguage } from "@/i18n/LanguageContext";

const projects = [
  {
    key: "farmfeed" as const,
    title: "Farmfeed",
    features: ["Mobile Application", "Web Application", "Dashboard", "Admin System"],
    tech: ["React Native", "React", "TypeScript", "Supabase"],
    gradient: "from-green-500/10 to-emerald-500/10",
    accentColor: "text-green-400",
    storeUrl: "https://play.google.com/store/apps/details?id=com.infuse.mobile.farmfeed",
    storeLabel: "Google Play",
  },
  {
    key: "durian" as const,
    title: "Farmfeed Durian",
    features: ["Farm Management", "Growth Tracking", "Harvest Planning"],
    tech: ["React Native", "TypeScript", "Supabase"],
    gradient: "from-yellow-500/10 to-amber-500/10",
    accentColor: "text-yellow-400",
    storeUrl: "https://play.google.com/store/apps/details?id=com.infuse.farmfeeddurian&hl=en",
    storeLabel: "Google Play",
  },
  {
    key: "iot" as const,
    title: "Farmfeed IoT",
    features: ["Real-time Monitoring", "Dashboard", "Device Management"],
    tech: ["React Native", "TypeScript", "Supabase"],
    gradient: "from-cyan-500/10 to-blue-500/10",
    accentColor: "text-cyan-400",
    storeUrl: "https://play.google.com/store/apps/details?id=com.infuse.farmfeed.iot&hl=en",
    storeLabel: "Google Play",
  },
  {
    key: "traffic" as const,
    title: "Smart Traffic",
    features: ["Traffic Dashboard", "Control Board", "Signal Monitoring", "Logging System"],
    tech: ["React", "TypeScript", "Python", "PostgreSQL", "Docker"],
    gradient: "from-purple-500/10 to-pink-500/10",
    accentColor: "text-purple-400",
    storeUrl: null,
    storeLabel: null,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-sm font-mono text-accent uppercase tracking-widest mb-4">
            {t.projects.label}
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-16">
            {t.projects.heading1}
            <br />
            <span className="text-muted">{t.projects.heading2}</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onHoverStart={() => setActiveProject(index)}
              onHoverEnd={() => setActiveProject(null)}
            >
              <TiltCard className="group relative h-full p-8 rounded-2xl border border-border bg-surface/30 backdrop-blur-sm hover:border-accent/30 transition-all duration-500 overflow-hidden">
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10" style={{ transform: "translateZ(40px)" }}>
                {/* Preview placeholder */}
                <div className="w-full h-40 rounded-xl bg-linear-to-br from-surface-light to-surface mb-6 border border-border/50 flex items-center justify-center overflow-hidden">
                  <motion.div
                    animate={
                      activeProject === index
                        ? { scale: 1.05, y: -5 }
                        : { scale: 1, y: 0 }
                    }
                    transition={{ duration: 0.4 }}
                    className="w-3/4 h-3/4 rounded-lg bg-linear-to-br from-border/50 to-surface-light flex items-center justify-center"
                  >
                    <span className={`text-3xl font-bold ${project.accentColor}`}>
                      {project.title.charAt(0)}
                    </span>
                  </motion.div>
                </div>

                <div className="flex items-start justify-between mb-2 gap-4">
                  <h4 className="text-xl font-semibold">{project.title}</h4>
                  {project.storeUrl && (
                    <a
                      href={project.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:border-accent/50 text-xs text-muted hover:text-accent transition-all duration-200"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-12.6-3.24-3.24L3.18 23.76zm16.44-12.36c.44-.25.72-.72.72-1.26 0-.54-.27-1.01-.71-1.26L17.1 7.5l-3.6 3.6 3.6 3.6 2.52-1.3zM3.33.37a1.4 1.4 0 0 0-.15.6v22.06c0 .22.05.42.15.6L15.9 11.1 3.33.37zm9.9 10.73L1.62.4A1.4 1.4 0 0 1 2.61.1l13.1 7.56-3.48 3.44z"/>
                      </svg>
                      {project.storeLabel}
                    </a>
                  )}
                </div>

                <p className="text-sm text-muted mb-4 leading-relaxed">
                  {t.projects.items[project.key]}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs px-3 py-1 rounded-full bg-background/80 border border-border text-muted"
                    >
                      {t.projects.features[feature] ?? feature}
                    </span>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full border border-accent/30 text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
