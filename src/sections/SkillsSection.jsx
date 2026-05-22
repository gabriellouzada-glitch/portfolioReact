import { motion } from 'framer-motion'
import { Code2, Zap, Cpu, Database, GitBranch, Monitor, Brain, Layers } from 'lucide-react'
import { staggerContainer, fadeInUp } from '../animations/variants'
import SectionTitle from '../components/SectionTitle'
import { skills } from '../data/portfolioData'

const iconMap = {
  code:      Code2,
  zap:       Zap,
  cpu:       Cpu,
  database:  Database,
  gitBranch: GitBranch,
  monitor:   Monitor,
  brain:     Brain,
  layers:    Layers,
}

const SkillsSection = () => (
  <section id="skills" className="relative py-32 overflow-hidden">
    {/* Top / bottom accent lines */}
    <div className="absolute top-0    left-0 right-0 divider-gradient h-px" />
    <div className="absolute bottom-0 left-0 right-0 divider-gradient h-px" />

    <div className="max-w-6xl mx-auto px-6">
      <SectionTitle
        label="O que sei fazer"
        title="Conhecimentos"
        subtitle="Tecnologias e ferramentas que utilizo nos meus estudos e projetos."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {skills.map((skill, i) => {
          const Icon = iconMap[skill.icon] ?? Code2
          return (
            <motion.div
              key={skill.name}
              variants={fadeInUp}
              className="group relative glass rounded-2xl p-6 border border-white/5 hover:border-accent/30 transition-all duration-500 overflow-hidden"
              whileHover={{ y: -5, boxShadow: '0 24px 60px rgba(204,0,0,0.11)' }}
            >
              {/* Top-glow on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(204,0,0,0.55), transparent)' }}
              />
              {/* Subtle radial shine */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(204,0,0,0.05) 0%, transparent 65%)' }}
              />

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors duration-300">
                <Icon size={22} className="text-accent" />
              </div>

              {/* Skill name */}
              <h3 className="text-sm font-semibold text-white mb-4 leading-snug">{skill.name}</h3>

              {/* Progress */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-white/28 uppercase tracking-widest">Nível</span>
                  <span className="text-[11px] font-mono text-accent">{skill.level}%</span>
                </div>
                <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-accent-dark via-accent to-accent-light rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 * i, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  </section>
)

export default SkillsSection
