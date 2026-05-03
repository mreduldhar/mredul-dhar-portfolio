import React from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../../hooks/useScrollReveal.js";
import { education } from "../../data/portfolioData.js";
import { fadeUp, fadeLeft, staggerContainer } from "../../utils/animations.js";

export default function Education() {
  const { ref, inView } = useScrollReveal(0.1);

  return (
    <section id="education" className="py-24 lg:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.span variants={fadeUp} className="section-tag block mb-4">
            04. Education
          </motion.span>
          <motion.h2 variants={fadeUp} className="section-heading">
            Academic{" "}
            <span className="text-accent">Background</span>
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                variants={fadeLeft}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                transition={{ delay: i * 0.2 }}
                className="relative pl-16 md:pl-24"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-6 top-6 w-5 h-5 rounded-full border-2 border-accent bg-ink flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>

                {/* Card */}
                <div className="glass-card rounded-sm p-6 lg:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="font-mono text-xs text-accent mb-1">{edu.duration}</div>
                      <h3 className="font-display text-xl font-semibold text-paper">
                        {edu.degree}
                      </h3>
                      <p className="text-muted mt-1">{edu.institution}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-4xl">{edu.logo}</span>
                      <div className="font-mono text-sm text-accent mt-1">{edu.result}</div>
                    </div>
                  </div>

                  <p className="text-muted leading-relaxed mb-5">{edu.description}</p>

                  {/* Course tags */}
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map(course => (
                      <span
                        key={course}
                        className="text-xs font-mono px-2.5 py-1 border border-border text-muted rounded-sm"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
