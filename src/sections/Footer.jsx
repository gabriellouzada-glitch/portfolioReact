import { motion } from 'framer-motion'
import { Heart, Github, Mail } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

const socials = [
  { Icon: Github, href: personalInfo.github,              label: 'GitHub', external: true  },
  { Icon: Mail,   href: `mailto:${personalInfo.email}`,   label: 'Email',  external: false },
]

const Footer = () => (
  <footer className="relative py-10 border-t border-white/5">
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <motion.div
          className="text-2xl font-black tracking-tighter select-none"
          whileHover={{ scale: 1.06 }}
        >
          <span className="text-white">GL</span>
          <span className="text-accent">.</span>
        </motion.div>

        {/* Copyright */}
        <p className="text-white/28 text-sm flex items-center gap-1.5">
          © {new Date().getFullYear()} Gabriel Louzada · Feito com{' '}
          <motion.span
            animate={{ scale: [1, 1.35, 1] }}
            transition={{ duration: 1.1, repeat: Infinity }}
          >
            <Heart size={11} className="text-accent fill-accent" />
          </motion.span>{' '}
          &amp; React
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-3">
          {socials.map(({ Icon, href, label, external }) => (
            <motion.a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="w-9 h-9 glass rounded-lg flex items-center justify-center text-white/38 hover:text-accent border border-white/5 hover:border-accent/30 transition-all duration-300"
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon size={14} />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
