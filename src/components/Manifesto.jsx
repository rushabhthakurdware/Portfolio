import { motion } from 'framer-motion'

const items = [
  { title: 'MOTION', sub: 'THAT MATTERS' },
  { title: 'SCALABLE', sub: 'ARCHITECTURE' },
  { title: 'EMOTIONAL', sub: 'INTERFACES' },
  { title: 'AI-DRIVEN', sub: 'LOGIC' }
]

export default function Manifesto() {
  return (
    <section className="section manifesto" id="manifesto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">The Manifesto</p>
        <h2 className="section-title">
          What I<br />
          <span style={{ color: 'var(--accent)' }}>Believe</span> In
        </h2>
      </motion.div>

      <div className="manifesto-grid">
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="manifesto-item"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="manifesto-number">0{i + 1}</div>
            <h3 className="manifesto-title">
              {item.title}<br />
              <span className="dim">{item.sub}</span>
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
