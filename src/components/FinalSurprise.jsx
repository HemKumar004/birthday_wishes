import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'

export default function FinalSurprise() {
  return (
    <motion.section
      className="scene"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ fontSize: 'clamp(50px, 14vw, 80px)', marginBottom: 10 }}
      >
        💌
      </motion.div>

      <motion.div
        className="glass-card"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ padding: 'clamp(22px, 5vw, 40px)', maxWidth: 620 }}
      >
        <p
          style={{
            fontSize: 'clamp(1rem, 3vw, 1.2rem)',
            fontWeight: 600,
            color: '#5b3a7a',
            lineHeight: 1.8,
            textAlign: 'left',
          }}
        >
          Dear Swetha,
          <br />
          <br />
          Life is definitely more entertaining with a person like you around.
          Keep smiling, keep annoying everyone, keep being your crazy self,
          and never stop being the wonderful person you are.
          <br />
          <br />
          Wishing you endless happiness, success, laughter, and beautiful
          memories.
          <br />
          <br />
          <span style={{ fontWeight: 800, color: '#ff5fa2' }}>
            Happy Birthday, Bestie! ❤️
          </span>
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{
          marginTop: 28,
          fontWeight: 800,
          fontSize: 'clamp(0.95rem, 3vw, 1.1rem)',
          color: '#7c3aed',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <Sparkles size={18} /> MADE WITH 100% LOVE AND 200% DRAMA! 😂
        <Heart size={18} fill="#ff5fa2" color="#ff5fa2" /> 💖
      </motion.p>
    </motion.section>
  )
}
