import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiFacebook, FiHeart } from "react-icons/fi";
import { personal } from "../../data/portfolioData.js";

const socials = [
  { icon: <FiGithub />,   href: personal.socials.github,   label: "GitHub"   },
  { icon: <FiLinkedin />, href: personal.socials.linkedin, label: "LinkedIn" },
  { icon: <FiFacebook />, href: personal.socials.facebook, label: "Facebook" },
];

const navLinks = [
  { label: "Home",      href: "#home"      },
  { label: "About",     href: "#about"     },
  { label: "Skills",    href: "#skills"    },
  { label: "Projects",  href: "#projects"  },
  { label: "Contact",   href: "#contact"   },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border bg-card/40 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid sm:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <p className="font-display text-2xl font-bold mb-3">
              <span className="text-paper">{personal.firstName}</span>
              <span className="text-accent">.</span>
            </p>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Frontend Developer passionate about building beautiful,
              performant web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="section-tag mb-4">Quick Links</p>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-muted text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="section-tag mb-4">Get In Touch</p>
            <ul className="space-y-2 text-sm text-muted">
              <li><a href={`mailto:${personal.email}`} className="hover:text-accent transition-colors">{personal.email}</a></li>
              <li><a href={`tel:${personal.phone}`}    className="hover:text-accent transition-colors">{personal.phone}</a></li>
              <li>{personal.location}</li>
            </ul>

            {/* Social icons */}
            <div className="flex gap-4 mt-5">
              {socials.map(({ icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, color: "#c8ff00" }}
                  className="text-muted text-lg transition-colors"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted text-sm flex items-center gap-1.5">
            © {year} {personal.name}. Made with{" "}
            <FiHeart className="text-accent" /> in Bangladesh.
          </p>
          <p className="text-muted text-xs font-mono">
            Built with React + Tailwind + Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
