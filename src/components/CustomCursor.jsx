import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Custom cursor — two-ring design with spring physics.
 * Only renders on pointer-device screens (not touch).
 */
const CustomCursor = () => {
  const [pos,      setPos]      = useState({ x: -100, y: -100 })
  const [hovered,  setHovered]  = useState(false)
  const [clicking, setClicking] = useState(false)
  const [visible,  setVisible]  = useState(false)
  const [isTouch,  setIsTouch]  = useState(false)

  useEffect(() => {
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      setIsTouch(true)
      return
    }

    const onMove  = (e) => { setPos({ x: e.clientX, y: e.clientY }); setVisible(true) }
    const onDown  = () => setClicking(true)
    const onUp    = () => setClicking(false)
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    const attachHover = () => {
      document.querySelectorAll('a, button, [role="button"], input, textarea, select').forEach((el) => {
        el.addEventListener('mouseenter', () => setHovered(true))
        el.addEventListener('mouseleave', () => setHovered(false))
      })
    }

    window.addEventListener('mousemove',   onMove)
    window.addEventListener('mousedown',   onDown)
    window.addEventListener('mouseup',     onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    // Re-attach when DOM changes (basic approach)
    attachHover()
    const mo = new MutationObserver(attachHover)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove',   onMove)
      window.removeEventListener('mousedown',   onDown)
      window.removeEventListener('mouseup',     onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      mo.disconnect()
    }
  }, [])

  if (isTouch || !visible) return null

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-accent pointer-events-none z-[9999]"
        style={{ width: 8, height: 8 }}
        animate={{ x: pos.x - 4, y: pos.y - 4, scale: clicking ? 0.5 : 1 }}
        transition={{ type: 'spring', stiffness: 900, damping: 40, mass: 0.3 }}
      />

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-accent/50 pointer-events-none z-[9998]"
        style={{ width: 36, height: 36 }}
        animate={{
          x:       pos.x - 18,
          y:       pos.y - 18,
          scale:   hovered ? 1.7 : clicking ? 0.75 : 1,
          opacity: hovered ? 0.75 : 0.35,
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 22, mass: 1 }}
      />
    </>
  )
}

export default CustomCursor
