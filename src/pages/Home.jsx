import React from "react";
import { motion } from "framer-motion";
import { pageTransition } from "../utils/animations.js";

import Navbar    from "../components/Navbar/Navbar.jsx";
import Footer    from "../components/Footer/Footer.jsx";
import Hero      from "../components/Hero/Hero.jsx";
import About     from "../components/About/About.jsx";
import Skills    from "../components/Skills/Skills.jsx";
import Education from "../components/Education/Education.jsx";
import Experience from "../components/Experience/Experience.jsx";
import Projects  from "../components/Projects/Projects.jsx";
import Contact   from "../components/Contact/Contact.jsx";

export default function Home() {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        {/* <Experience /> */}
        <Projects />
        <Contact />
      </main>
      <Footer />
    </motion.div>
  );
}
