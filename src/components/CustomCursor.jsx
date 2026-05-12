import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const onMouseOver = (e) => {
      const target = e.target
      if (target.closest('a, button, .project-card, .about-card, .social-link, .btn-primary')) {
        dot.current?.classList.add('hovering')
        ring.current?.classList.add('hovering')
      }
    }

    const onMouseOut = (e) => {
      const target = e.target
      if (target.closest('a, button, .project-card, .about-card, .social-link, .btn-primary')) {
        dot.current?.classList.remove('hovering')
        ring.current?.classList.remove('hovering')
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)

    let raf
    const animate = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.15
      pos.current.y += (mouse.current.y - pos.current.y) * 0.15
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.08
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.08

      if (dot.current) {
        dot.current.style.left = `${pos.current.x}px`
        dot.current.style.top = `${pos.current.y}px`
      }
      if (ring.current) {
        ring.current.style.left = `${ringPos.current.x}px`
        ring.current.style.top = `${ringPos.current.y}px`
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
