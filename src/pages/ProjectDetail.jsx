import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "../data/portfolioData.js";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, pageTransition } from "../utils/animations.js";
import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";

// Reusable section block inside detail page
function DetailSection({ title, children }) {
  return (
    <motion.div variants={fadeUp} className="glass-card rounded-sm p-6 lg:p-8">
      <h3 className="font-display text-lg font-semibold text-paper mb-4 flex items-center gap-2">
        <span className="w-1 h-5 bg-accent rounded-full inline-block" />
        {title}
      </h3>
      {children}
    </motion.div>
  );
}

export default function ProjectDetail() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const project   = projects.find(p => p.id === id);

  // 404 guard
  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="font-display text-3xl">Project Not Found</p>
        <button onClick={() => navigate("/")} className="btn-primary">
          Go Home
        </button>
      </div>
    );
  }

  const relatedProjects = projects.filter(p => p.id !== id).slice(0, 2);

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      <Navbar />

      <main className="pt-24 pb-0">

        {/* ── Hero Banner ─────────────────────────────────── */}
        <div className="relative h-72 lg:h-96 overflow-hidden">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

          {/* Back button */}
          <button
            onClick={() => navigate(-1)}
            className="absolute top-6 left-6 lg:left-12 flex items-center gap-2 text-paper/80 hover:text-accent transition-colors"
          >
            <FiArrowLeft /> Back to Projects
          </button>

          {/* Title overlay */}
          <div className="absolute bottom-8 left-6 lg:left-12 right-6 lg:right-12">
            <span className="section-tag block mb-2">{project.category}</span>
            <h1 className="font-display text-3xl lg:text-5xl font-bold text-paper">
              {project.title}
            </h1>
            <p className="text-accent mt-1">{project.subtitle}</p>
          </div>
        </div>

        {/* ── Main Content ─────────────────────────────────── */}
        <div className="max-w-5xl mx-auto px-6 lg:px-12 py-12 lg:py-20">
          <motion.div
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >

            {/* Action buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                <FiExternalLink /> View Live Site
              </a>
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-outline">
                <FiGithub /> GitHub Repository
              </a>
            </motion.div>

            {/* Description */}
            <DetailSection title="Project Overview">
              <p className="text-muted leading-relaxed">{project.description}</p>
            </DetailSection>

            {/* Tech Stack */}
            <DetailSection title="Technology Stack">
              <div className="space-y-4">
                {Object.entries(project.techStack).map(([layer, techs]) =>
                  techs.length > 0 && (
                    <div key={layer}>
                      <p className="font-mono text-xs text-accent mb-2 uppercase tracking-widest">
                        {layer}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {techs.map(t => (
                          <span key={t} className="text-sm px-3 py-1 border border-border text-paper font-mono rounded-sm">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            </DetailSection>

            {/* Challenges */}
            <DetailSection title="Challenges Faced">
              <ul className="space-y-3">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted">
                    <span className="text-accent font-bold mt-0.5 font-mono text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </DetailSection>

            {/* Future Improvements */}
            <DetailSection title="Future Improvements">
              <ul className="space-y-3">
                {project.improvements.map((imp, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted">
                    <span className="text-accent mt-1">→</span>
                    {imp}
                  </li>
                ))}
              </ul>
            </DetailSection>

            {/* Screenshots (if multiple) */}
            {project.screenshots.length > 1 && (
              <motion.div variants={fadeUp}>
                <h3 className="font-display text-lg font-semibold text-paper mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-accent rounded-full inline-block" />
                  Screenshots
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.screenshots.map((src, i) => (
                    <img key={i} src={src} alt={`Screenshot ${i+1}`}
                      className="w-full h-48 object-cover rounded-sm border border-border"
                    />
                  ))}
                </div>
              </motion.div>
            )}

          </motion.div>

          {/* ── Related Projects ──────────────────────────── */}
          {relatedProjects.length > 0 && (
            <div className="mt-16 lg:mt-24">
              <p className="section-tag mb-8">Other Projects</p>
              <div className="grid sm:grid-cols-2 gap-6">
                {relatedProjects.map(rel => (
                  <Link
                    key={rel.id}
                    to={`/project/${rel.id}`}
                    className="glass-card rounded-sm overflow-hidden group"
                  >
                    <div className="h-36 overflow-hidden">
                      <img
                        src={rel.thumbnail}
                        alt={rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-display font-semibold text-paper mb-0.5">{rel.title}</h4>
                      <p className="text-muted text-sm">{rel.subtitle}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
