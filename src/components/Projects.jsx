import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    name: 'Sunshine',
    tags: ['React', 'GSAP', 'UI/UX'],
    url: '#',
    color: '#ff6b35'
  },
  {
    name: 'BOLA HMC',
    tags: ['Next.js', 'Three.js', 'Design'],
    url: '#',
    color: '#4ecdc4'
  },
  {
    name: 'Netify',
    tags: ['TypeScript', 'Node.js', 'API'],
    url: '#',
    color: '#7b68ee'
  },
  {
    name: 'ClipQuest',
    tags: ['React', 'AI', 'Video'],
    url: '#',
    color: '#ff4757'
  }
]

export default function Projects() {
  return (
    <section className="section projects" id="work">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">The Artworks</p>
        <h2 className="section-title">
          Selected<br />
          <span style={{ color: 'var(--accent)' }}>Projects</span>
        </h2>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <motion.a
            key={i}
            href={project.url}
            className="project-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{
              width: '100%',
              height: '100%',
              background: `linear-gradient(135deg, ${project.color}22 0%, ${project.color}08 50%, var(--bg-card) 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 6rem)',
                fontWeight: 800,
                color: project.color,
                opacity: 0.12,
                letterSpacing: '-0.03em',
                position: 'absolute'
              }}>
                {project.name}
              </span>
            </div>

            <div className="project-overlay">
              <span className="project-number">0{i + 1}</span>
              <h3 className="project-name">{project.name}</h3>
              <div className="project-tags">
                {project.tags.map((tag, j) => (
                  <span key={j} className="project-tag">{tag}</span>
                ))}
              </div>
              <span className="project-link">
                Visit Site <FiExternalLink />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
