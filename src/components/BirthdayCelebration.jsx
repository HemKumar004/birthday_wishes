import { useState } from 'react'
import { motion } from 'framer-motion'
import { PartyPopper, ArrowRight } from 'lucide-react'
import confetti from 'canvas-confetti'

// Month/day are the only parts used for the age calculation — never rendered.
const BIRTH_MONTH_INDEX = 11 // December
const BIRTH_DAY = 15
const BIRTH_YEAR = 2002

function calculateAge() {
  const today = new Date()
  let age = today.getFullYear() - BIRTH_YEAR
  const hasHadBirthdayThisYear =
    today.getMonth() > BIRTH_MONTH_INDEX ||
    (today.getMonth() === BIRTH_MONTH_INDEX && today.getDate() >= BIRTH_DAY)
  if (!hasHadBirthdayThisYear) age -= 1
  return age
}

const FUNNY_MESSAGE =
  "Congratulations! You've successfully survived another 365 days of being dramatic, annoying, cute, and absolutely impossible to replace! 🤣❤️"

export default function BirthdayCelebration({ onNext }) {
  const age = calculateAge()
  const [bursts, setBursts] = useState(0)

  const handleCakeClick = (e) => {
    const x = e.clientX / window.innerWidth
    const y = e.clientY / window.innerHeight
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { x, y },
      colors: ['#ff6bb3', '#a855f7', '#60a5fa', '#fbbf24', '#34d399'],
    })
    setBursts((b) => b + 1)
  }

  return (
    <motion.section
      className="scene"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1
        className="scene-title"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 140, delay: 0.1 }}
      >
        HAPPY BIRTHDAY, SWETHA! 🥳
      </motion.h1>

      <motion.button
        aria-label="Click the cake for confetti"
        onClick={handleCakeClick}
        whileHover={{ scale: 1.08, rotate: 3 }}
        whileTap={{ scale: 0.92 }}
        style={{
          background: 'none',
          fontSize: 'clamp(80px, 24vw, 140px)',
          margin: '10px 0',
          filter: 'drop-shadow(0 10px 20px rgba(168,85,247,0.3))',
        }}
        animate={{ y: [0, -10, 0] }}
        transition={{ y: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
      >
        🎂
      </motion.button>

      <motion.div
        className="glass-card"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ padding: '18px 32px', margin: '16px 0' }}
      >
        <p style={{ fontSize: '1rem', fontWeight: 600, color: '#7c3aed', marginBottom: 4 }}>
          Officially leveling up to
        </p>
        <p style={{ fontSize: 'clamp(2.5rem, 10vw, 4rem)', fontWeight: 900, color: '#ff5fa2' }}>
          {age}
        </p>
        <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#5b3a7a' }}>
          years of pure chaos & charm ✨
        </p>
      </motion.div>

      <motion.p
        className="scene-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {FUNNY_MESSAGE}
      </motion.p>

      {bursts > 0 && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '0.9rem', color: '#7c3aed', fontWeight: 700, marginBottom: 12 }}
        >
          {bursts >= 5 ? "OK the cake is going to be destroyed, stop! 😭" : "Tap the cake again! 🎉"}
        </motion.p>
      )}

      <motion.button
        className="big-button"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={onNext}
        style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <PartyPopper size={20} /> NEXT SURPRISE <ArrowRight size={20} />
      </motion.button>
    </motion.section>
  )
}
