import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href="#" className="nav-logo">
        RUSHABH<span className="accent">.</span>
      </a>

      <div className="nav-status">
        <span className="status-dot" />
        Available for Projects
      </div>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#manifesto">Manifesto</a>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          Resume
        </a>{" "}
        <a href="#contact">Contact</a>
        
      </div>
    </motion.nav>
  );
}
