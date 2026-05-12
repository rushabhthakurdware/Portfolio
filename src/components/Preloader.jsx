import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onComplete }) {
  const [step, setStep] = useState(0)
  
  // The 3-step sequence
  const sequence = [
    "LOADING PORTFOLIO",
    "FEATURING",
    "RUSHABH THAKURDWARE"
  ]

  useEffect(() => {
    // Step 0 to 1 (Loading to Featuring)
    const timer1 = setTimeout(() => setStep(1), 1500)
    
    // Step 1 to 2 (Featuring to Name)
    const timer2 = setTimeout(() => setStep(2), 2800)

    // Final Exit
    const exitTimer = setTimeout(() => onComplete(), 4500)
    
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(exitTimer)
    }
  }, [onComplete])

  const containerVariants = {
    animate: {
      transition: { staggerChildren: 0.03 }
    }
  }

  const letterVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  }

  return (
    <div className="preloader-wrapper">
      <motion.div 
        className="preloader-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 4.2, ease: "linear" }}
      />

      <div className="preloader-box">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit={{ opacity: 0, y: -10 }}
            className="text-container"
          >
            {sequence[step].split("").map((char, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className="letter"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}