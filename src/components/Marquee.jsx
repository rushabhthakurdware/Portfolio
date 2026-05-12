export default function Marquee() {
  const items = [
    'React', 'Next.js', 'Three.js', 'Node.js', 'TypeScript',
    'Figma', 'GSAP', 'Tailwind', 'MongoDB', 'Python'
  ]

  const doubled = [...items, ...items]

  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i}>
            {i > 0 && <span className="dot" style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--accent)',
              marginRight: '3rem',
              verticalAlign: 'middle'
            }} />}
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
