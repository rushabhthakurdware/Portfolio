import { motion } from 'framer-motion'
import { FiCode, FiLayout, FiZap, FiLayers } from 'react-icons/fi'

const cards = [
  {
    icon: <FiCode />,
    title: 'Clean Code',
    desc: 'Writing scalable, maintainable code with modern architectures and best practices that stand the test of time.'
  },
  {
    icon: <FiLayout />,
    title: 'UI/UX Design',
    desc: 'Crafting pixel-perfect interfaces with intuitive user experiences that delight and engage every visitor.'
  },
  {
    icon: <FiZap />,
    title: 'Performance',
    desc: 'Optimizing every millisecond — fast load times, smooth animations, and responsive interactions across all devices.'
  },
  {
    icon: <FiLayers />,
    title: '3D & Motion',
    desc: 'Bringing interfaces to life with immersive 3D elements, fluid animations, and interactive visual storytelling.'
  }
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
}

export default function About() {
  return (
    <section className="section about" id="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <p className="section-label">What Sets Me Apart</p>
        <h2 className="section-title">
          Bring your<br />
          <span style={{ color: 'var(--accent)' }}>Imagination</span> into reality
        </h2>
      </motion.div>

      <motion.div
        className="about-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {cards.map((card, i) => (
          <motion.div key={i} className="about-card" variants={cardVariants}>
            <div className="about-card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
