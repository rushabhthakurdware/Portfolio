import { motion } from 'framer-motion'
import { FiMail } from 'react-icons/fi'
import { FaInstagram, FaLinkedinIn, FaGithub, FaTwitter } from 'react-icons/fa'
import { SiLeetcode } from "react-icons/si";
export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <motion.div
        className="contact-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="section-label" style={{ justifyContent: 'center' }}>Get In Touch</p>
        <h2 className="contact-title">
          Let's <span className="accent-text">Build</span><br />
          Something Great
        </h2>
        <p className="contact-desc">
          Have a project in mind or just want to chat? I'm always open to discussing
          new opportunities and creative ideas.
        </p>

        <motion.a
          href="mailto:rushabhthakurdware@gmail.com"
          className="contact-email"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <FiMail /> rushabhthakurdware@gmail.com
        </motion.a>

        <div className="contact-socials">
          <a href="https://www.instagram.com/rushabh_thakurdware?utm_source=qr&igsh=MTg5OHJmaHBrZGNpdQ%3D%3D" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/in/rushabh-thakurdware-63a9a12aa/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="https://github.com/rushabhthakurdware" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://leetcode.com/u/SppaIy3jR2/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LeetCode">
            <SiLeetcode />
          </a>
          
        </div>
      </motion.div>
    </section>
  )
}
