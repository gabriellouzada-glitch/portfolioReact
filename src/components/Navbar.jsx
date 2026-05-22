import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/portfolioData'
import { useActiveSection } from '../hooks/useActiveSection'

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'contact']

const Navbar = () => {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* ── Main bar ─────────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? 'glass border-b border-white/5 py-3' : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo('#home') }}
            className="text-xl font-black tracking-tighter select-none"
            whileHover={{ scale: 1.06 }}
            whileTap={{  scale: 0.94 }}
          >
            <span className="text-white">GL</span>
            <span className="text-accent">.</span>
          </motion.a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => {
              const id       = href.replace('#', '')
              const isActive = activeSection === id
              return (
                <li key={label}>
                  <motion.a
                    href={href}
                    onClick={(e) => { e.preventDefault(); scrollTo(href) }}
                    className={`relative text-sm font-medium tracking-wide transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/45 hover:text-white/85'
                    }`}
                    whileHover={{ y: -1 }}
                  >
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute -bottom-1.5 left-0 right-0 h-px bg-accent"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </motion.a>
                </li>
              )
            })}
          </ul>

          {/* CTA */}
          <motion.a
            href="mailto:gabriellouzada544@gmail.com"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-[11px] font-bold tracking-[0.18em] uppercase border border-accent/35 text-accent hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 rounded-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 0 22px rgba(204,0,0,0.35)' }}
            whileTap={{ scale: 0.95 }}
          >
            Contato
          </motion.a>

          {/* Mobile toggle */}
          <motion.button
            aria-label="Abrir menu"
            className="md:hidden text-white/60 hover:text-white transition-colors"
            onClick={() => setMobileOpen((o) => !o)}
            whileTap={{ scale: 0.88 }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* ── Mobile drawer ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 right-0 w-72 z-40 glass border-l border-white/5 flex flex-col pt-24 pb-10 px-8"
            >
              <motion.button
                aria-label="Fechar menu"
                className="absolute top-6 right-6 text-white/45 hover:text-white transition-colors"
                onClick={() => setMobileOpen(false)}
                whileTap={{ scale: 0.88 }}
              >
                <X size={22} />
              </motion.button>

              <ul className="flex flex-col gap-7">
                {navLinks.map(({ label, href }, i) => (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <a
                      href={href}
                      onClick={(e) => { e.preventDefault(); scrollTo(href) }}
                      className={`text-lg font-semibold transition-colors duration-300 ${
                        activeSection === href.replace('#', '') ? 'text-accent' : 'text-white/55 hover:text-white'
                      }`}
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
