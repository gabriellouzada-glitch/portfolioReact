import { motion } from 'framer-motion'
import { GraduationCap, Code2, Cpu, Rocket } from 'lucide-react'
import { fadeInLeft, fadeInRight, staggerContainer } from '../animations/variants'
import SectionTitle from '../components/SectionTitle'
import { personalInfo } from '../data/portfolioData'

const highlights = [
  { Icon: GraduationCap, label: 'Formação',   value: 'Análise e Desenvolvimento de Sistemas · UNIFOR' },
  { Icon: Code2,         label: 'Foco',       value: 'Desenvolvimento Web Frontend'                   },
  { Icon: Cpu,           label: 'Background', value: 'Engenharia de Produção'                         },
  { Icon: Rocket,        label: 'Objetivo',   value: 'Criar soluções tecnológicas impactantes'        },
]

const AboutSection = () => (
  <section id="about" className="relative py-32 overflow-hidden">
    <div className="max-w-6xl mx-auto px-6">
      <SectionTitle
        label="Quem sou eu"
        title="Sobre mim"
        center={false}
      />

      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* ── Visual card ──────────────────────────────────────────────── */}
        <motion.div
          variants={fadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative"
        >
          <div className="relative w-full aspect-square max-w-sm mx-auto md:mx-0">
            {/* Outer decorative border */}
            <div className="absolute inset-0 rounded-2xl border border-accent/15" />
            <div className="absolute inset-2 rounded-xl border border-white/5" />

            {/* Glass panel with avatar placeholder */}
            <div className="absolute inset-4 rounded-lg overflow-hidden glass">
              <div
                className="w-full h-full flex flex-col items-center justify-center gap-4"
                style={{
                  background:
                    'radial-gradient(circle at 50% 38%, rgba(204,0,0,0.13) 0%, rgba(6,6,9,0.85) 65%)',
                }}
              >
                {/* Try to load profile image; fall back to initials */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-center"
                >
                  <img
                    src="/img/profile.png"
                    alt="Gabriel Louzada"
                    className="w-32 h-32 rounded-full object-cover border-2 border-accent/40 mx-auto shadow-lg shadow-accent/20"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                      e.currentTarget.nextSibling.style.display = 'block'
                    }}
                  />
                  <div className="hidden text-7xl font-black text-white/10 select-none">GL</div>
                  <div className="w-14 h-px bg-accent/30 mx-auto mt-5" />
                </motion.div>
              </div>
            </div>

            {/* Floating status badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -right-4 glass border border-white/10 rounded-xl px-4 py-3 shadow-xl"
            >
              <div className="text-[10px] text-white/35 uppercase tracking-widest">Status</div>
              <div className="text-sm font-semibold text-white flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
                Em transição de carreira
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ── Text content ─────────────────────────────────────────────── */}
        <motion.div
          variants={fadeInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <p className="text-white/55 text-lg leading-relaxed mb-10">
            {personalInfo.about}
          </p>

          {/* Highlight cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-3"
          >
            {highlights.map(({ Icon, label, value }, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden:   { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
                }}
                className="flex items-start gap-4 glass rounded-xl p-4 border border-white/5 hover:border-accent/25 transition-all duration-300 group"
                whileHover={{ x: 5 }}
              >
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon size={16} className="text-accent" />
                </div>
                <div>
                  <div className="text-[10px] text-white/28 uppercase tracking-widest mb-0.5">{label}</div>
                  <div className="text-sm text-white/65">{value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
)

export default AboutSection
