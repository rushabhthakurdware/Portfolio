import { useState, useEffect } from 'react'
import CustomCursor from './components/CustomCursor'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Scene3D from './components/Scene3D'
import About from './components/About'
import Marquee from './components/Marquee'
import Projects from './components/Projects'
import Manifesto from './components/Manifesto'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { AnimatePresence } from 'framer-motion'
import Imagination from './components/Imagination'
import ParticleBackground from "./components/ParticleBackground";
export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    // Disable default scroll during preloader
    if (!loaded) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [loaded])

  useEffect(() => {
  const moveGlow = (e) => {
    document.body.style.setProperty("--mx", `${e.clientX}px`);
    document.body.style.setProperty("--my", `${e.clientY}px`);
  };

  window.addEventListener("mousemove", moveGlow);

  return () => {
    window.removeEventListener("mousemove", moveGlow);
  };
}, []);
  return (
    <>
    <ParticleBackground />

      <CustomCursor />
      <div className="noise" />
              {/* Changed 'loading' to '!loaded' and setLoaded to 'true' on completion */}

      <AnimatePresence mode="wait">
        {!loaded && (
          <Preloader key="preloader" onComplete={() => setLoaded(true)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {loaded && (
          <div className="site-content">
  <Navbar />

  <main>
    <div style={{ position: "relative" }}>
      <Hero />
      <Scene3D />
    </div>

    <Marquee />
    <About />
    <Imagination />
    <Projects />
    <Manifesto />
    <Contact />
  </main>

  <Footer />
</div>
        )}
      </AnimatePresence>
    </>
  )
}