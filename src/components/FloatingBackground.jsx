import { useMemo } from 'react'
import { motion } from 'framer-motion'

const EMOJIS = ['🎈', '✨', '💖', '⭐', '🎀', '🩷', '💜', '🫧']

function seededRandom(seed) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

export default function FloatingBackground({ density = 18 }) {
  const items = useMemo(() => {
    return Array.from({ length: density }).map((_, i) => {
      const r1 = seededRandom(i * 12.9898)
      const r2 = seededRandom(i * 78.233)
      const r3 = seededRandom(i * 37.719)
      return {
        id: i,
        emoji: EMOJIS[i % EMOJIS.length],
        left: r1 * 100,
        size: 18 + r2 * 26,
        duration: 12 + r3 * 14,
        delay: -(r1 * 20),
        drift: (r2 - 0.5) * 80,
      }
    })
  }, [density])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {items.map((item) => (
        <motion.span
          key={item.id}
          initial={{ y: '110vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '-15vh',
            x: [0, item.drift, 0],
            opacity: [0, 1, 1, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: `${item.left}%`,
            fontSize: `${item.size}px`,
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.08))',
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  )
}
