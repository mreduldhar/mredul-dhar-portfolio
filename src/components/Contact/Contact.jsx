import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useScrollReveal } from "../../hooks/useScrollReveal.js";
import { personal } from "../../data/portfolioData.js";
import { fadeUp, fadeLeft, fadeRight, staggerContainer } from "../../utils/animations.js";

const contactInfo = [
  { icon: <FiMail />,      label: "Email",     value: personal.email,    href: `mailto:${personal.email}`              },
  { icon: <FiPhone />,     label: "Phone",     value: personal.phone,    href: `tel:${personal.phone}`                 },
  { icon: <FaWhatsapp />,  label: "WhatsApp",  value: personal.phone,    href: `https://wa.me/${personal.whatsapp}`    },
  { icon: <FiMapPin />,    label: "Location",  value: personal.location, href: null                                    },
];

export default function Contact() {
  const { ref, inView } = useScrollReveal(0.1);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = e =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate network request (replace with real API call / EmailJS / Formspree)
    await new Promise(r => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 lg:py-36 relative" ref={ref}>
      {/* Accent orb */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16 text-center"
        >
          <motion.span variants={fadeUp} className="section-tag block mb-4">
            07. Contact
          </motion.span>
          <motion.h2 variants={fadeUp} className="section-heading">
            Let's{" "}
            <span className="text-accent">Connect</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted text-lg mt-4 max-w-xl mx-auto">
            Have a project in mind or just want to say hi? My inbox is always open.
            I'll try my best to get back to you within 24 hours.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* ── Left: Contact Info ─────────────────────────── */}
          <motion.div
            variants={staggerContainer(0.12, 0.2)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-6"
          >
            {contactInfo.map(({ icon, label, value, href }) => (
              <motion.div key={label} variants={fadeLeft}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : "_self"}
                    rel="noreferrer"
                    className="glass-card rounded-sm p-5 flex items-center gap-4 group"
                  >
                    <span className="text-2xl text-accent group-hover:scale-110 transition-transform">
                      {icon}
                    </span>
                    <div>
                      <p className="text-muted text-xs font-mono mb-0.5">{label}</p>
                      <p className="text-paper font-medium">{value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="glass-card rounded-sm p-5 flex items-center gap-4">
                    <span className="text-2xl text-accent">{icon}</span>
                    <div>
                      <p className="text-muted text-xs font-mono mb-0.5">{label}</p>
                      <p className="text-paper font-medium">{value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Availability status */}
            <motion.div variants={fadeLeft} className="glass-card rounded-sm p-5">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <p className="text-paper font-medium">Available for Freelance</p>
              </div>
              <p className="text-muted text-sm mt-2">
                Currently open to frontend development projects and full-time opportunities.
              </p>
            </motion.div>
          </motion.div>

          {/* ── Right: Contact Form ────────────────────────── */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-sm p-6 lg:p-8 space-y-5">

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="section-tag text-xs block mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-ink border border-border text-paper px-4 py-3 text-sm font-body focus:border-accent focus:outline-none transition-colors placeholder:text-muted/50"
                  />
                </div>
                <div>
                  <label className="section-tag text-xs block mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-ink border border-border text-paper px-4 py-3 text-sm font-body focus:border-accent focus:outline-none transition-colors placeholder:text-muted/50"
                  />
                </div>
              </div>

              <div>
                <label className="section-tag text-xs block mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry / Collaboration"
                  className="w-full bg-ink border border-border text-paper px-4 py-3 text-sm font-body focus:border-accent focus:outline-none transition-colors placeholder:text-muted/50"
                />
              </div>

              <div>
                <label className="section-tag text-xs block mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-ink border border-border text-paper px-4 py-3 text-sm font-body focus:border-accent focus:outline-none transition-colors resize-none placeholder:text-muted/50"
                />
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full justify-center disabled:opacity-60"
              >
                {sending ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block w-4 h-4 border-2 border-ink border-t-transparent rounded-full"
                    />
                    Sending...
                  </span>
                ) : sent ? (
                  "Message Sent! ✓"
                ) : (
                  <>
                    <FiSend />
                    Send Message
                  </>
                )}
              </motion.button>

              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-sm text-center"
                >
                  Thanks! I'll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
