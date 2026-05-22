import { motion } from 'framer-motion'
import { Mail, Github, MapPin, Send } from 'lucide-react'
import { fadeInLeft, fadeInRight } from '../animations/variants'
import SectionTitle from '../components/SectionTitle'
import AnimatedButton from '../components/AnimatedButton'
import { personalInfo } from '../data/portfolioData'

const contactItems = [
  {
    Icon:     Mail,
    label:    'Email',
    value:    'gabriellouzada544@gmail.com',
    href:     `mailto:gabriellouzada544@gmail.com`,
    external: false,
  },
  {
    Icon:     Github,
    label:    'GitHub',
    value:    '@gabriellouzada-glitch',
    href:     'https://github.com/gabriellouzada-glitch',
    external: true,
  },
  {
    Icon:     MapPin,
    label:    'Localização',
    value:    'Fortaleza, CE — Brasil',
    href:     null,
    external: false,
  },
]

const ContactSection = () => (
  <section id="contact" className="relative py-32 overflow-hidden">
    {/* Radial accent bottom */}
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          'radial-gradient(ellipse 55% 45% at 50% 100%, rgba(204,0,0,0.06) 0%, transparent 70%)',
      }}
    />

    <div className="max-w-6xl mx-auto px-6">
      <SectionTitle
        label="Vamos conversar"
        title="Contato"
        subtitle="Tem um projeto em mente ou quer trocar ideias? Fale comigo."
      />

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* ── Left: contact info ───────────────────────────────────────── */}
        <motion.div
          variants={fadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="space-y-5"
        >
          <p className="text-white/50 text-lg leading-relaxed">
            Estou sempre aberto a novos desafios, oportunidades de estágio ou simplesmente
            uma boa conversa sobre tecnologia. Sinta-se à vontade para entrar em contato.
          </p>

          <div className="space-y-3">
            {contactItems.map(({ Icon, label, value, href, external }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 hover:border-accent/25 transition-all duration-300 group"
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                  <Icon size={17} className="text-accent" />
                </div>

                <div>
                  <div className="text-[10px] text-white/28 uppercase tracking-widest mb-0.5">{label}</div>
                  {href ? (
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="text-sm text-white/65 hover:text-accent transition-colors duration-300"
                    >
                      {value}
                    </a>
                  ) : (
                    <div className="text-sm text-white/65">{value}</div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Right: CTA card ──────────────────────────────────────────── */}
        <motion.div
          variants={fadeInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <div
            className="glass rounded-2xl p-8 border border-white/5"
            style={{ boxShadow: '0 0 80px rgba(204,0,0,0.04)' }}
          >
            <h3 className="text-2xl font-bold text-white mb-3 leading-snug">
              Vamos criar algo incrível
            </h3>
            <p className="text-white/40 mb-8 leading-relaxed text-sm">
              Clique no botão abaixo para me enviar um email.
              Responderei o mais rápido possível.
            </p>

            <AnimatedButton
              href={`mailto:${personalInfo.email}`}
              variant="primary"
              className="w-full justify-center text-base py-4"
            >
              <Send size={16} />
              Enviar Email
            </AnimatedButton>

            <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between gap-4">
              <span className="text-xs text-white/28">Também disponível em</span>
              <AnimatedButton
                href={personalInfo.github}
                variant="outline"
                external
                className="text-xs py-2 px-4"
              >
                <Github size={13} />
                GitHub
              </AnimatedButton>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
)

export default ContactSection
