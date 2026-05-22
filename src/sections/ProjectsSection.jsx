import SectionTitle from '../components/SectionTitle'
import ProjectCard from './ProjectCard'
import { projects } from '../data/portfolioData'

const ProjectsSection = () => (
  <section id="projects" className="relative py-32 overflow-hidden">
    <div className="max-w-6xl mx-auto px-6">
      <SectionTitle
        label="O que construí"
        title="Projetos"
        subtitle="Uma seleção dos projetos que desenvolvi ao longo da minha jornada."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </div>
  </section>
)

export default ProjectsSection
