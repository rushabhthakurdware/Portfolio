import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import gsap from 'gsap'
import './Hero.css'

export default function Hero() {
  const titleRef = useRef(null)
  const heroRef = useRef(null)
  const photoRef = useRef(null)

  const handlePhotoMove = (e) => {
    const photo = photoRef.current
    if (!photo) return

    const rect = photo.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -10
    const rotateY = ((x - centerX) / centerX) * 10

    gsap.to(photo, {
      rotateX,
      rotateY,
      scale: 1.05,
      duration: 0.4,
      ease: 'power3.out',
      transformPerspective: 900,
      transformOrigin: 'center',
    })
  }

  const handlePhotoLeave = () => {
    gsap.to(photoRef.current, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    })
  }

  useEffect(() => {
    const tl = gsap.timeline({ delay: 2.6 })

    const lines = titleRef.current?.querySelectorAll('.line span')
    if (lines) {
      tl.to(lines, {
        y: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.12,
      })
    }

    const roleFills = heroRef.current?.querySelectorAll('.role-fill')
    const roleOutlines = heroRef.current?.querySelectorAll('.role-outline')

    if (roleFills) {
      tl.fromTo(
        roleFills,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', stagger: 0.1 },
        '-=0.6'
      )
    }

    if (roleOutlines) {
      tl.fromTo(
        roleOutlines,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power4.out', stagger: 0.1 },
        '-=0.7'
      )
    }
  }, [])

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-left">
        <motion.p
          className="hero-greeting"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.6 }}
        >
          <span className="wave" role="img" aria-label="wave">👋</span>{' '}
          HI, MY NAME IS
        </motion.p>

        <h1 className="hero-name" ref={titleRef}>
          <span className="line"><span>RUSHABH</span></span>
          <span className="line1"><span>THAKURDWARE</span></span>
        </h1>

        <motion.div
          className="hero-status"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 0.6 }}
        >
          <span className="status-label">CURRENT STATUS</span>
          <span className="status-value">
            Available for <span className="accent-text">Projects</span>
          </span>
        </motion.div>

        <motion.div
          className="hero-socials"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.8, duration: 0.6 }}
        >
          <a href="https://leetcode.com/u/SppaIy3jR2/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LeetCode">
            <SiLeetcode />
          </a>
          <a href="https://www.linkedin.com/in/rushabh-thakurdware-63a9a12aa/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
          <a href="https://github.com/rushabhthakurdware" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <FaGithub />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-center"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.8, duration: 1.2 }}
      >
        <div
          className="hero-photo-wrapper"
          ref={photoRef}
          onMouseMove={handlePhotoMove}
          onMouseLeave={handlePhotoLeave}
        >
          <div className="hero-photo-glow" />

          <img src="/RC1-removebg-preview.png" className="hero-rgb hero-rgb-red" alt="" />
          <img src="/RC1-removebg-preview.png" className="hero-rgb hero-rgb-cyan" alt="" />

          <img
            src="/RC1-removebg-preview.png"
            alt="Rushabh"
            className="hero-photo"
          />
        </div>
      </motion.div>

      <div className="hero-right">
        <motion.div
          className="hero-roles"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 0.8 }}
        >
          <div className="role-row">
            <span className="role-number">01</span>
            <span className="role-fill">DEVELOP<span className="accent-text">ER</span></span>
          </div>
          <div className="role-row">
            <span className="role-number">02</span>
            <span className="role-outline">& DESIGNER</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 0.8 }}
        >
          <div className="cta-label">GET IN TOUCH</div>
          <div className="cta-row">
            <span className="cta-text">LET'S TALK</span>
            <a href="mailto:rushabhthakurdware@gmail.com" className="cta-btn" aria-label="Contact">
              <FiArrowUpRight />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="hero-bg-text" aria-hidden="true">
        DEVELOPER
      </div>

      <motion.div
        className="hero-side-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.0, duration: 0.6 }}
        aria-hidden="true"
      >
        DESIGN &bull; BUILD &bull; DEPLOY
      </motion.div>

      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}