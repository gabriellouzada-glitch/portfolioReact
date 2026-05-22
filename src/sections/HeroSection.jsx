import { motion } from 'framer-motion'
import { ChevronDown, Github, Mail, ArrowRight } from 'lucide-react'
import { personalInfo, stats } from '../data/portfolioData'
import AnimatedButton from '../components/AnimatedButton'

const HeroSection = () => {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const firstName = personalInfo.name.split(' ')[0]
  const lastName  = personalInfo.name.split(' ')[1]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Centre spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(204,0,0,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 flex flex-col items-center text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y:   0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mb-10 inline-flex items-center gap-2.5 px-5 py-2 glass rounded-full text-xs font-medium text-white/55 border border-white/8 select-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)] animate-pulse" />
          Disponível para oportunidades
        </motion.div>

        {/* Name */}
        <div className="overflow-hidden mb-3">
          <motion.h1
            className="text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-black tracking-tighter leading-[0.9] text-white"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0,      opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {firstName}{' '}
            <span className="text-gradient-red">{lastName}</span>
          </motion.h1>
        </div>

        {/* Title line */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y:  0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="text-base sm:text-lg text-white/40 font-light tracking-widest uppercase mb-5 select-none"
        >
          {personalInfo.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y:  0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="text-white/40 text-base md:text-lg max-w-2xl leading-relaxed mb-12"
        >
          Engenheiro de Produção em transição para{' '}
          <span className="text-white/70 font-medium">Tech</span>.{' '}
          Transformando ideias em{' '}
          <span className="text-white/70 font-medium">soluções digitais</span>{' '}
          através de código limpo e design moderno.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y:  0 }}
          transition={{ delay: 1.7, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-20"
        >
          <AnimatedButton
            variant="primary"
            onClick={() => scrollTo('#projects')}
            className="gap-2.5 px-7 py-3.5 text-sm"
          >
            Ver Projetos
            <ArrowRight size={15} />
          </AnimatedButton>

          <AnimatedButton
            href={personalInfo.github}
            variant="outline"
            external
            className="px-7 py-3.5 text-sm"
          >
            <Github size={15} />
            GitHub
          </AnimatedButton>

          <AnimatedButton
            href={`mailto:${personalInfo.email}`}
            variant="ghost"
            className="px-5 py-3.5 text-sm"
          >
            <Mail size={15} />
            Email
          </AnimatedButton>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y:  0 }}
          transition={{ delay: 1.9, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-14 mb-24"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black text-accent tabular-nums">{value}</div>
              <div className="text-[11px] text-white/30 tracking-[0.25em] uppercase mt-1">{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          onClick={() => scrollTo('#about')}
          className="flex flex-col items-center gap-2 text-white/25 hover:text-white/55 transition-colors duration-300"
          aria-label="Rolar para baixo"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <ChevronDown size={15} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}

export default HeroSection
