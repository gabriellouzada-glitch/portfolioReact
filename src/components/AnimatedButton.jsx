import { motion } from 'framer-motion'

/**
 * Polymorphic animated button / link.
 *
 * Props:
 *   variant  – 'primary' | 'outline' | 'ghost'
 *   href     – renders <a> when provided, else <button>
 *   external – adds target="_blank" + rel="noopener noreferrer"
 */
const buttonStyles = {
  primary: 'bg-accent text-white hover:bg-accent-light shadow-lg shadow-accent/20 hover:shadow-accent-light/30',
  outline: 'border border-accent/40 text-accent hover:border-accent hover:bg-accent/10',
  ghost:   'text-white/55 hover:text-white',
}

const AnimatedButton = ({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  external = false,
  type = 'button',
  ...rest
}) => {
  const base =
    'inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide rounded-lg transition-all duration-300 relative overflow-hidden'

  const motionProps = {
    whileHover: { scale: 1.04 },
    whileTap:   { scale: 0.96 },
  }

  const sharedProps = {
    className: `${base} ${buttonStyles[variant]} ${className}`,
    ...rest,
  }

  // Shine sweep on hover
  const shine = (
    <motion.span
      aria-hidden
      className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
      initial={{ x: '-120%' }}
      whileHover={{ x: '220%' }}
      transition={{ duration: 0.55 }}
    />
  )

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        {...motionProps}
        {...sharedProps}
      >
        {shine}
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} {...motionProps} {...sharedProps}>
      {shine}
      {children}
    </motion.button>
  )
}

export default AnimatedButton
