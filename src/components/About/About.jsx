import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useScrollReveal } from "../../hooks/useScrollReveal.js";
import { about, personal } from "../../data/portfolioData.js";
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from "../../utils/animations.js";

export default function About() {
  const { ref: sectionRef, inView } = useScrollReveal(0.1);

  return (
    <section id="about" className="py-24 lg:py-36 relative" ref={sectionRef}>
      {/* Decorative line */}
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section Header */}
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.span variants={fadeUp} className="section-tag block mb-4">
            02. About Me
          </motion.span>
          <motion.h2 variants={fadeUp} className="section-heading">
            More Than Just{" "}
            <span className="text-accent">Code</span>
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ── Left: Text ───────────────────────────────── */}
          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-6"
          >
            {about.paragraphs.map((para, i) => (
              <motion.p key={i} variants={fadeLeft} className="text-muted text-lg leading-relaxed">
                {para}
              </motion.p>
            ))}

            {/* Fun facts row */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-3 pt-4"
            >
              {["React.js", "TypeScript", "Tailwind CSS", "Node.js", "Figma", "MongoDB"].map(tag => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1.5 border border-border text-accent rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Location badge */}
            <motion.div variants={fadeUp} className="flex items-center gap-2 text-muted pt-2">
              <span className="text-accent text-lg">📍</span>
              <span>{personal.location}</span>
            </motion.div>
          </motion.div>

          {/* ── Right: Stats ─────────────────────────────── */}
          <motion.div
            variants={staggerContainer(0.12, 0.3)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {about.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={fadeRight}
                  className="glass-card rounded-sm p-6 group"
                >
                  <div className="font-display text-4xl font-bold text-accent mb-1">
                    {inView ? (
                      <CountUp end={stat.value} duration={2} delay={0.3} suffix="+" />
                    ) : (
                      "0+"
                    )}
                  </div>
                  <div className="text-muted text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* "What I do" card */}
            <motion.div variants={fadeUp} className="glass-card rounded-sm p-6">
              <h3 className="font-display text-xl font-semibold text-paper mb-4">
                What I Love Building
              </h3>
              <ul className="space-y-3">
                {[
                  { icon: "🎨", text: "Beautiful, accessible user interfaces" },
                  { icon: "⚡", text: "Performant, scalable React applications" },
                  { icon: "📱", text: "Mobile-first responsive layouts" },
                  { icon: "✨", text: "Delightful micro-interactions & animations" },
                ].map(({ icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-muted">
                    <span className="text-lg mt-0.5">{icon}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
