import { motion } from 'framer-motion'
import { Github, ExternalLink, Code2 } from 'lucide-react'

const ProjectCard = ({ project, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 44 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ delay: index * 0.13, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    className="group relative glass rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-500 overflow-hidden flex flex-col"
    whileHover={{ y: -7, boxShadow: '0 32px 80px rgba(204,0,0,0.13)' }}
  >
    {/* Top glow line */}
    <div
      className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{ background: 'linear-gradient(90deg, transparent, rgba(204,0,0,0.6), transparent)' }}
    />

    {/* Header visual */}
    <div
      className="relative h-44 overflow-hidden flex-shrink-0"
      style={{ background: 'linear-gradient(135deg, rgba(204,0,0,0.09) 0%, rgba(6,6,9,0.95) 100%)' }}
    >
      {/* Decorative icon */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.07] group-hover:opacity-[0.14] transition-opacity duration-500">
        <Code2 size={72} className="text-accent" />
      </div>

      {/* Scan line animation */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent animate-scan opacity-0 group-hover:opacity-100" />

      {/* Year badge */}
      <div className="absolute bottom-4 left-5 font-mono text-[11px] text-white/25">{project.year}</div>

      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-4 right-4">
          <span className="px-2.5 py-1 text-[10px] font-black tracking-[0.2em] uppercase bg-accent text-white rounded-md">
            Destaque
          </span>
        </div>
      )}
    </div>

    {/* Body */}
    <div className="p-6 flex flex-col flex-1">
      <h3 className="text-base font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300 leading-snug">
        {project.title}
      </h3>

      <p className="text-sm text-white/45 leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-[11px] font-medium bg-white/5 text-white/45 rounded-md border border-white/8 group-hover:border-accent/20 group-hover:text-white/65 transition-all duration-300"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-5 border-t border-white/5">
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-white/50 hover:text-white border border-white/10 hover:border-white/30 rounded-lg transition-all duration-300"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Github size={13} />
          GitHub
        </motion.a>

        <motion.a
          href={project.demo}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold bg-accent/10 text-accent hover:bg-accent hover:text-white border border-accent/30 hover:border-accent rounded-lg transition-all duration-300"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <ExternalLink size={13} />
          Demo
        </motion.a>
      </div>
    </div>
  </motion.article>
)

export default ProjectCard
