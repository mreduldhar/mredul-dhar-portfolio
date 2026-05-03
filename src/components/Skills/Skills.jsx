import React, { useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../../hooks/useScrollReveal.js";
import { skillCategories } from "../../data/portfolioData.js";
import { fadeUp, staggerContainer, scaleIn } from "../../utils/animations.js";

// Individual skill bar
function SkillBar({ name, level, inView, delay = 0 }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="font-medium text-paper text-sm">{name}</span>
        <span className="font-mono text-xs text-accent">{level}%</span>
      </div>
      <div className="h-1.5 bg-border rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-accent to-green-400 rounded-full origin-left"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: level / 100 } : { scaleX: 0 }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useScrollReveal(0.1);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="py-24 lg:py-36 relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.span variants={fadeUp} className="section-tag block mb-4">
            03. Skills
          </motion.span>
          <motion.h2 variants={fadeUp} className="section-heading">
            My Tech{" "}
            <span className="text-accent">Arsenal</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted text-lg mt-4 max-w-xl">
            Tools and technologies I've worked with and continue to refine through
            real-world projects and continuous learning.
          </motion.p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex gap-2 mb-10 border-b border-border pb-0"
        >
          {skillCategories.map((cat, i) => (
            <button
              key={cat.category}
              onClick={() => setActiveTab(i)}
              className={`relative flex items-center gap-2 px-5 py-3 text-sm font-medium transition-colors duration-200 ${
                activeTab === i ? "text-accent" : "text-muted hover:text-paper"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.category}
              {activeTab === i && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Skills Content */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-6">
          {skillCategories[activeTab].skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <SkillBar
                name={skill.name}
                level={skill.level}
                inView={inView}
                delay={0.1 + i * 0.1}
              />
            </motion.div>
          ))}
        </div>

        {/* Technology logos / tags (all skills at a glance) */}
        <motion.div
          variants={staggerContainer(0.05, 0.4)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-20"
        >
          <motion.p variants={fadeUp} className="section-tag mb-6">
            Technologies I've Worked With
          </motion.p>
          <div className="flex flex-wrap gap-3">
            {skillCategories.flatMap(cat => cat.skills).map(skill => (
              <motion.span
                key={skill.name}
                variants={scaleIn}
                whileHover={{ scale: 1.05, borderColor: "rgba(200,255,0,0.6)" }}
                className="px-4 py-2 border border-border text-muted text-sm font-mono rounded-sm cursor-default transition-colors"
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
