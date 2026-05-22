import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

/**
 * Full-screen animated loader shown on first visit.
 * Calls onComplete() when the fake progress bar hits 100 %.
 */
const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(id)
          setTimeout(onComplete, 450)
          return 100
        }
        // Accelerate slightly toward the end
        return prev + (prev < 70 ? 1.8 : 2.8)
      })
    }, 18)
    return () => clearInterval(id)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#060609]"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Name */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="text-5xl font-black tracking-tighter select-none">
          <span className="text-white">Gabriel</span>
          <span className="text-accent"> Louzada</span>
        </span>
        <p className="text-[11px] text-white/30 mt-2 tracking-[0.35em] uppercase">Portfólio</p>
      </motion.div>

      {/* Track */}
      <div className="relative w-64 h-px bg-white/8 overflow-hidden rounded-full">
        {/* Fill */}
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-accent-light rounded-full"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
        {/* Shimmer */}
        <motion.div
          className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{ x: [-40, 290] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <motion.p
        className="text-white/25 text-[11px] font-mono mt-4 tabular-nums"
        animate={{ opacity: [0.25, 0.6, 0.25] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      >
        {Math.floor(Math.min(progress, 100))}%
      </motion.p>
    </motion.div>
  )
}

export default Loader
