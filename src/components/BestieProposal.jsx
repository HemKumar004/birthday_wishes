import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const NO_TEXTS = [
  'NOPE 😂',
  'TRY AGAIN!',
  'CATCH ME!',
  'NEVER GONNA HAPPEN!',
  'TOO SLOW!',
  'NOT TODAY!',
  'IMPOSSIBLE 🤣',
  "CAN'T TOUCH THIS!",
  'MISSED ME!',
]

const NO_BTN_W = 170
const NO_BTN_H = 56
const YES_MARGIN = 40
const FLEE_RADIUS = 140

export default function BestieProposal({ onYes }) {
  const containerRef = useRef(null)
  const yesRef = useRef(null)
  const noRef = useRef(null)
  const [noPos, setNoPos] = useState({ x: 0, y: 0 })
  const [noText, setNoText] = useState(NO_TEXTS[0])
  const [placed, setPlaced] = useState(false)
  const lastMoveRef = useRef(0)

  const getRects = useCallback(() => {
    const container = containerRef.current
    const yesBtn = yesRef.current
    if (!container || !yesBtn) return null
    const cRect = container.getBoundingClientRect()
    const yRect = yesBtn.getBoundingClientRect()
    return { cRect, yRect }
  }, [])

  const randomPosition = useCallback(() => {
    const rects = getRects()
    if (!rects) return { x: 0, y: 0 }
    const { cRect, yRect } = rects

    const maxX = Math.max(cRect.width - NO_BTN_W - 16, 16)
    const maxY = Math.max(cRect.height - NO_BTN_H - 16, 16)

    // Yes button's box in container-local coordinates, expanded by a safety margin.
    const yesLocal = {
      left: yRect.left - cRect.left - YES_MARGIN,
      right: yRect.right - cRect.left + YES_MARGIN,
      top: yRect.top - cRect.top - YES_MARGIN,
      bottom: yRect.bottom - cRect.top + YES_MARGIN,
    }

    let x = 0
    let y = 0
    for (let attempt = 0; attempt < 20; attempt++) {
      x = 16 + Math.random() * maxX
      y = 16 + Math.random() * maxY
      const overlapsYes =
        x < yesLocal.right && x + NO_BTN_W > yesLocal.left &&
        y < yesLocal.bottom && y + NO_BTN_H > yesLocal.top
      if (!overlapsYes) break
    }
    return { x, y }
  }, [getRects])

  const flee = useCallback(() => {
    const now = Date.now()
    if (now - lastMoveRef.current < 120) return // throttle so it doesn't go haywire
    lastMoveRef.current = now
    setNoPos(randomPosition())
    setNoText(NO_TEXTS[Math.floor(Math.random() * NO_TEXTS.length)])
  }, [randomPosition])

  useEffect(() => {
    // initial placement, once layout is ready
    const id = requestAnimationFrame(() => {
      setNoPos(randomPosition())
      setPlaced(true)
    })
    const handleResize = () => setNoPos(randomPosition())
    window.addEventListener('resize', handleResize)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('resize', handleResize)
    }
  }, [randomPosition])

  const handleContainerMouseMove = (e) => {
    const noBtn = noRef.current
    if (!noBtn) return
    const rect = noBtn.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
    if (dist < FLEE_RADIUS) flee()
  }

  const handleNoTouch = (e) => {
    e.preventDefault()
    flee()
  }

  return (
    <motion.section
      className="scene"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1
        className="scene-title"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 130 }}
      >
        SWETHA, WILL YOU BE MY BESTIEEE FOREVER? 🥹💖
      </motion.h1>

      <p className="scene-subtitle">
        (Warning: one of these buttons has serious commitment issues)
      </p>

      <div
        ref={containerRef}
        onMouseMove={handleContainerMouseMove}
        style={{
          position: 'relative',
          width: 'min(92vw, 640px)',
          height: 'min(58vh, 420px)',
          minHeight: 260,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <motion.button
            ref={yesRef}
            onClick={onYes}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            whileTap={{ scale: 0.9 }}
            className="big-button"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 0 0 0 rgba(255,107,179,0.6)',
              zIndex: 3,
            }}
          >
            <Heart size={20} fill="white" /> YESSS! OBVIOUSLY ❤️
          </motion.button>
        </div>

        {placed && (
          <motion.button
            ref={noRef}
            onMouseEnter={flee}
            onTouchStart={handleNoTouch}
            onClick={flee}
            animate={{ left: noPos.x, top: noPos.y }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            style={{
              position: 'absolute',
              width: NO_BTN_W,
              height: NO_BTN_H,
              borderRadius: 50,
              background: 'linear-gradient(135deg, #a1a1aa, #71717a)',
              color: 'white',
              fontWeight: 800,
              fontSize: '0.95rem',
              boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
              zIndex: 2,
              touchAction: 'none',
            }}
          >
            {noText}
          </motion.button>
        )}
      </div>
    </motion.section>
  )
}
