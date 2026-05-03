import React from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../../hooks/useScrollReveal.js";
import { experience } from "../../data/portfolioData.js";
import { fadeUp, fadeLeft, staggerContainer } from "../../utils/animations.js";

export default function Experience() {
  const { ref, inView } = useScrollReveal(0.1);

  return (
    <section id="experience" className="py-24 lg:py-36 bg-card/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.span variants={fadeUp} className="section-tag block mb-4">
            05. Experience
          </motion.span>
          <motion.h2 variants={fadeUp} className="section-heading">
            Work{" "}
            <span className="text-accent">History</span>
          </motion.h2>
        </motion.div>

        {/* Experience cards */}
        <div className="space-y-8">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              variants={fadeLeft}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: i * 0.15 }}
              className="glass-card rounded-sm p-6 lg:p-8 group"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div className="flex items-start gap-4">
                  <span className="text-3xl mt-1">{exp.logo}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-paper">
                      {exp.role}
                    </h3>
                    <p className="text-accent font-medium mt-0.5">{exp.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm text-muted">{exp.duration}</div>
                  <span className="inline-block mt-1 text-xs px-2 py-0.5 border border-accent/40 text-accent rounded-sm font-mono">
                    {exp.type}
                  </span>
                </div>
              </div>

              <p className="text-muted leading-relaxed mb-5">{exp.description}</p>

              {/* Achievements */}
              <ul className="space-y-2 mb-5">
                {exp.achievements.map((a, j) => (
                  <li key={j} className="flex items-start gap-2 text-muted text-sm">
                    <span className="text-accent mt-1">▸</span>
                    {a}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {exp.tech.map(t => (
                  <span key={t} className="text-xs font-mono px-3 py-1 bg-ink border border-border text-muted rounded-sm">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
