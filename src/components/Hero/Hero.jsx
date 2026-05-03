import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FiGithub, FiLinkedin, FiTwitter, FiFacebook,
  FiDownload, FiArrowDown,
} from "react-icons/fi";
import { personal } from "../../data/portfolioData.js";
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from "../../utils/animations.js";

// Floating decoration orbs
const Orb = ({ className }) => (
  <div className={`absolute rounded-full blur-3xl opacity-15 pointer-events-none ${className}`} />
);

export default function Hero() {
  const socialLinks = [
    { icon: <FiGithub />,   href: personal.socials.github,   label: "GitHub"   },
    { icon: <FiLinkedin />, href: personal.socials.linkedin, label: "LinkedIn" },
    { icon: <FiFacebook />, href: personal.socials.facebook, label: "Facebook" },
  ];

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background Orbs */}
      <Orb className="w-96 h-96 bg-accent top-20 -left-20" />
      <Orb className="w-64 h-64 bg-blue-500 bottom-20 right-10" />
      <Orb className="w-48 h-48 bg-purple-500 top-1/2 right-1/3" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(var(--paper) 1px, transparent 1px), linear-gradient(90deg, var(--paper) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Left: Text Content ─────────────────────────── */}
          <motion.div
            variants={staggerContainer(0.15, 0.2)}
            initial="hidden"
            animate="visible"
            className="space-y-8 order-2 lg:order-1"
          >
            {/* Intro badge */}
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span className="section-tag">Hello, World!</span>
              <span className="inline-block w-12 h-px bg-accent" />
            </motion.div>

            {/* Name */}
            <motion.h1 variants={fadeUp} className="section-heading">
              I'm{" "}
              <span className="relative inline-block">
                <span className="text-accent">{personal.name}</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 8" fill="none"
                >
                  <path
                    d="M0 4 Q50 0 100 4 Q150 8 200 4"
                    stroke="#c8ff00" strokeWidth="2" fill="none"
                    strokeDasharray="200" strokeDashoffset="200"
                    style={{ animation: "drawLine 1s 0.8s ease forwards" }}
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Animated designation */}
            <motion.div variants={fadeUp} className="font-display text-2xl lg:text-3xl font-semibold text-muted">
              A{" "}
              <TypeAnimation
                sequence={[
                  "Frontend Developer",   2000,
                  "React Specialist",     2000,
                  "UI Craftsman",         2000,
                  "Problem Solver",       2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-paper"
              />
            </motion.div>

            {/* Tagline */}
            <motion.p variants={fadeUp} className="text-muted text-lg leading-relaxed max-w-lg">
              {personal.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href={personal.resumeUrl} download className="btn-primary">
                <FiDownload className="text-lg" />
                Download Resume
              </a>
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-outline"
              >
                View Projects
              </button>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={fadeUp} className="flex items-center gap-5 pt-2">
              <span className="text-muted text-sm font-mono">Find me on</span>
              <span className="w-8 h-px bg-border" />
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-muted hover:text-accent text-xl transition-colors duration-200 hover:-translate-y-1 inline-block"
                >
                  {icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Profile Image ───────────────────────── */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center items-center order-1 lg:order-2"
          >
            {/* Rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-[340px] h-[340px] lg:w-[420px] lg:h-[420px] rounded-full border border-dashed border-accent/30"
            />

            {/* Outer glow ring */}
            <div className="absolute w-[300px] h-[300px] lg:w-[380px] lg:h-[380px] rounded-full bg-accent/5 border border-accent/20" />

            {/* Profile Image */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-60 h-60 lg:w-72 lg:h-72"
            >
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-accent/40 shadow-2xl shadow-accent/10">
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Status badge */}
              <div className="absolute bottom-4 -right-4 bg-card border border-border rounded-xl px-3 py-2 flex items-center gap-2 text-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-paper font-medium">Open to work</span>
              </div>
            </motion.div>

            {/* Corner dots decoration */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full bg-accent"
                style={{
                  top:    i < 2 ? "10%"  : "90%",
                  left:   i % 2 === 0 ? "10%" : "90%",
                }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
              />
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={scrollToAbout}
        >
          <span className="section-tag text-xs">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <FiArrowDown className="text-accent text-xl" />
          </motion.div>
        </motion.div>
      </div>

      {/* SVG line animation style */}
      <style>{`
        @keyframes drawLine {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </section>
  );
}
