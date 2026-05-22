import { motion } from 'framer-motion'
import { useScrollProgress } from '../hooks/useScrollProgress'

/**
 * Thin accent-coloured bar that grows from left → right
 * as the user scrolls down the page.
 */
const ScrollProgress = () => {
  const progress = useScrollProgress()

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-white/5">
      <motion.div
        className="h-full bg-gradient-to-r from-accent-dark via-accent to-accent-light origin-left"
        style={{ scaleX: progress / 100 }}
      />
    </div>
  )
}

export default ScrollProgress
