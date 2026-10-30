import { LuArrowRight } from 'react-icons/lu'
import { projects } from '../data/projects'
import { socialLinks } from '../data/socialLinks'
import ProjectCard from './ProjectCard'

const github = socialLinks.find((s) => s.name === 'GitHub')

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="section-title">Projects</h2>
          <p className="mt-2 text-base text-muted">Things I’ve built and shipped.</p>
        </div>
        <a
          href={`${github.url}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-sm font-bold text-ink hover:text-brand"
        >
          View All Projects <LuArrowRight size={16} />
        </a>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
