// ─── Fade variants ────────────────────────────────────────────────────────────
export const fadeInUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

export const fadeInDown = {
  hidden:  { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

export const fadeInLeft = {
  hidden:  { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.7,  ease: [0.16, 1, 0.3, 1] } },
}

export const fadeInRight = {
  hidden:  { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7,  ease: [0.16, 1, 0.3, 1] } },
}

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1,   transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

// ─── Container / stagger ──────────────────────────────────────────────────────
export const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

export const staggerFast = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

// ─── Hero text reveal ─────────────────────────────────────────────────────────
export const heroTitle = {
  hidden:  { opacity: 0, y: '110%' },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

// ─── Card hover ───────────────────────────────────────────────────────────────
export const cardHover = {
  rest:  { y: 0, boxShadow: '0 0 0 rgba(204,0,0,0)' },
  hover: { y: -6, boxShadow: '0 28px 70px rgba(204,0,0,0.12)', transition: { duration: 0.35, ease: 'easeOut' } },
}
