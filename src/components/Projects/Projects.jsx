import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiExternalLink, FiGithub, FiArrowRight } from "react-icons/fi";
import { useScrollReveal } from "../../hooks/useScrollReveal.js";
import { projects } from "../../data/portfolioData.js";
import { fadeUp, staggerContainer, scaleIn } from "../../utils/animations.js";

const categories = ["All", "Full Stack", "Frontend"];

// Individual project card
function ProjectCard({ project, index }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={scaleIn}
      custom={index}
      whileHover={{ y: -8 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="glass-card rounded-sm overflow-hidden group cursor-pointer"
      onClick={() => navigate(`/project/${project.id}`)}
    >
      {/* Thumbnail */}
      <div className="relative h-52 overflow-hidden">
        <motion.img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Overlay */}
        <motion.div
          className="absolute inset-0 bg-ink/70 flex items-center justify-center gap-4"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            onClick={e => e.stopPropagation()}
            className="p-3 bg-accent text-ink rounded-full hover:scale-110 transition-transform"
          >
            <FiExternalLink className="text-lg" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={e => e.stopPropagation()}
            className="p-3 bg-card border border-border text-paper rounded-full hover:scale-110 transition-transform"
          >
            <FiGithub className="text-lg" />
          </a>
        </motion.div>

        {/* Category badge */}
        <span className="absolute top-3 left-3 text-xs font-mono px-2.5 py-1 bg-ink/80 border border-border text-accent rounded-sm">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-paper mb-1">
          {project.title}
        </h3>
        <p className="text-accent text-sm mb-3">{project.subtitle}</p>
        <p className="text-muted text-sm leading-relaxed line-clamp-2 mb-5">
          {project.description}
        </p>

        {/* Tech stack preview */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.frontend.slice(0, 3).map(t => (
            <span key={t} className="text-xs font-mono px-2 py-0.5 bg-ink border border-border text-muted rounded-sm">
              {t}
            </span>
          ))}
          {project.techStack.frontend.length > 3 && (
            <span className="text-xs font-mono px-2 py-0.5 text-muted">
              +{project.techStack.frontend.length - 3} more
            </span>
          )}
        </div>

        {/* View details button */}
        <button className="flex items-center gap-2 text-sm font-semibold text-accent group/btn">
          View Details
          <motion.span
            animate={{ x: hovered ? 4 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <FiArrowRight />
          </motion.span>
        </button>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { ref, inView } = useScrollReveal(0.05);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 lg:py-36 relative" ref={ref}>
      {/* Background decoration */}
      <div className="absolute left-0 top-1/3 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-12"
        >
          <motion.span variants={fadeUp} className="section-tag block mb-4">
            06. Projects
          </motion.span>
          <motion.h2 variants={fadeUp} className="section-heading">
            Things I've{" "}
            <span className="text-accent">Built</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted text-lg mt-4 max-w-xl">
            A curated selection of projects — from side experiments to production
            applications. Click any card to see the full breakdown.
          </motion.p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex gap-2 mb-10"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 text-sm font-medium font-mono transition-all duration-200 border rounded-sm ${
                activeFilter === cat
                  ? "bg-accent text-ink border-accent"
                  : "bg-transparent text-muted border-border hover:border-accent/40 hover:text-paper"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 xl:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
