import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Gift } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function YesCelebration({ onNext }) {
  const firedRef = useRef(false)

  useEffect(() => {
    if (firedRef.current) return
    firedRef.current = true

    const duration = 2500
    const end = Date.now() + duration

    const colors = ['#ff6bb3', '#a855f7', '#60a5fa', '#fbbf24', '#34d399']

    confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 }, colors })

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors,
      })
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors,
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()

    const fireworks = setInterval(() => {
      confetti({
        particleCount: 60,
        startVelocity: 30,
        spread: 360,
        origin: { x: Math.random(), y: Math.random() * 0.5 },
        colors,
      })
    }, 700)

    const timeout = setTimeout(() => clearInterval(fireworks), duration)
    return () => {
      clearInterval(fireworks)
      clearTimeout(timeout)
    }
  }, [])

  return (
    <motion.section
      className="scene"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        animate={{ rotate: [0, -8, 8, -8, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1 }}
        style={{ fontSize: 'clamp(70px, 20vw, 110px)' }}
      >
        🏆
      </motion.div>

      <motion.h1
        className="scene-title"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 140, delay: 0.1 }}
      >
        HAHAHAHA! I KNEW IT! 😂❤️
      </motion.h1>

      <motion.div
        className="glass-card"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ padding: '24px 28px', maxWidth: 520, margin: '10px 0 26px' }}
      >
        <p style={{ fontSize: 'clamp(1rem, 3vw, 1.15rem)', fontWeight: 700, lineHeight: 1.7, color: '#5b3a7a' }}>
          Sorry Swetha, there was no escape from this friendship!
          <br />
          Officially promoted to <span style={{ color: '#ff5fa2' }}>BESTIE FOREVER!</span> 🏆
          <br />
          Lifetime subscription activated.
          <br />
          No cancellation. No refunds.
          <br />
          Unlimited drama included. 🤣💗
        </p>
      </motion.div>

      <motion.button
        className="big-button"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={onNext}
        style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <Gift size={20} /> ONE MORE SURPRISE <Trophy size={20} />
      </motion.button>
    </motion.section>
  )
}
