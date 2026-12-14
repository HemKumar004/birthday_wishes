import { motion } from 'framer-motion'
import { Gift, Sparkles } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function WelcomeScreen({ onOpen }) {
  const handleOpen = () => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#ff6bb3', '#a855f7', '#60a5fa', '#fbbf24'],
    })
    setTimeout(onOpen, 450)
  }

  return (
    <motion.section
      className="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 120 }}
      >
        <h1 className="scene-title">HEY SWETHAAAAA!! 🎀</h1>
      </motion.div>

      <motion.p
        className="scene-subtitle"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35 }}
      >
        Someone very special was born today... and unfortunately, the world
        has to tolerate her another year! 😂
      </motion.p>

      <motion.div
        className="cake-wrap"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
      >
        <AnimatedCake />
      </motion.div>

      <motion.button
        className="big-button"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={handleOpen}
        style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <Gift size={22} /> OPEN YOUR SURPRISE <Sparkles size={22} />
      </motion.button>
    </motion.section>
  )
}

function AnimatedCake() {
  return (
    <div style={{ position: 'relative', fontSize: 'clamp(70px, 20vw, 120px)', lineHeight: 1 }}>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        🎂
      </motion.div>
      <motion.div
        animate={{ opacity: [1, 0.3, 1], scale: [1, 1.15, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '0.35em',
        }}
      >
        🔥
      </motion.div>
    </div>
  )
}
