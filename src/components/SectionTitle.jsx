import { motion } from 'framer-motion'
import { fadeInUp } from '../animations/variants'

/**
 * Reusable section heading block.
 *
 * Props:
 *   label    – small uppercase eyebrow text (red)
 *   title    – large bold heading
 *   subtitle – optional muted paragraph below title
 *   center   – default true; set false for left-aligned headings
 */
const SectionTitle = ({ label, title, subtitle, center = true }) => (
  <motion.div
    variants={fadeInUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-80px' }}
    className={`mb-16 ${center ? 'text-center' : ''}`}
  >
    <span className="block text-[11px] font-bold tracking-[0.3em] uppercase text-accent mb-4">
      {label}
    </span>

    <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight mb-4">
      {title}
    </h2>

    {subtitle && (
      <p className={`text-white/45 text-base md:text-lg leading-relaxed ${center ? 'max-w-xl mx-auto' : 'max-w-xl'}`}>
        {subtitle}
      </p>
    )}

    <motion.div
      className={`mt-6 h-px divider-gradient w-28 ${center ? 'mx-auto' : ''}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    />
  </motion.div>
)

export default SectionTitle
