import { useState } from 'react'
import { projectsData } from '../data/projectsData'

const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'featured', label: 'Destacados' },
  { id: 'saas', label: 'Sistemas / SaaS' },
  { id: 'web', label: 'Web / PWA' },
  { id: 'database', label: 'Base de Datos' },
  { id: 'ui', label: 'UI / Producto' },
]

const matchesFilter = (project, filterId) => {
  if (filterId === 'all') return true
  if (filterId === 'featured') return Boolean(project.featured)
  if (filterId === 'saas') return project.demoKey === 'andina' || project.demoKey === 'inventory' || project.demoKey === 'saas'
  if (filterId === 'web') return project.demoKey === 'urban' || project.demoKey === 'fichacamba'
  if (filterId === 'database') return project.demoKey === 'database'
  if (filterId === 'ui') return project.demoKey === 'uikit' || project.demoKey === 'remotion'
  return true
}

const Projects = ({ onProjectClick }) => {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = projectsData.filter((project) =>
    matchesFilter(project, activeFilter)
  )

  return (
    <section id="proyectos" className="py-16 px-6 border-b border-black dark:border-white">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              PROYECTOS
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 max-w-2xl">
              Demos interactivas en ventana: sistemas internos, inventario, base de datos ER,
              landing SaaS y componentes UI.
            </p>
          </div>
          <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400">
            {filteredProjects.length} de {projectsData.length}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filtrar proyectos">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3 py-1.5 text-xs uppercase tracking-wider border transition-colors ${
                  isActive
                    ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                    : 'border-black/40 dark:border-white/40 hover:border-black dark:hover:border-white'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between h-full border border-black dark:border-white bg-white dark:bg-black hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[5px_5px_0px_0px_rgba(255,255,255,1)] transition-all duration-300"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onProjectClick(project)}
                  className="w-full text-left"
                  aria-label={`Abrir demo interactiva de ${project.title}`}
                >
                  <div className="relative h-28 bg-gray-100 dark:bg-gray-900 border-b border-black dark:border-white flex flex-col items-center justify-center gap-1 overflow-hidden">
                    {project.featured && (
                      <span className="absolute top-2 left-2 text-[9px] px-1.5 py-0.5 bg-black text-white dark:bg-white dark:text-black uppercase tracking-wider font-semibold">
                        Destacado
                      </span>
                    )}
                    <span className="absolute top-2 right-2 text-[9px] px-1.5 py-0.5 border border-black/40 dark:border-white/40 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <i className={`bi ${project.icon} text-3xl transition-transform duration-300 group-hover:scale-110 mt-3`}></i>
                    <span className="text-[10px] uppercase tracking-widest opacity-80 group-hover:opacity-100 transition-opacity">
                      Abrir demo
                    </span>
                  </div>
                </button>

                <div className="p-4">
                  <h3 className="text-base font-bold mb-1.5 uppercase tracking-wide leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] px-1.5 py-0.5 border border-black/60 dark:border-white/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onProjectClick(project)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black text-white dark:bg-white dark:text-black text-[11px] uppercase tracking-wider font-semibold hover:opacity-80 transition-opacity"
                >
                  <i className="bi bi-window"></i>
                  Demo
                </button>

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-black dark:border-white text-[11px] uppercase tracking-wider font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    {project.demoLabel || 'Sitio'}
                    <i className="bi bi-box-arrow-up-right text-[9px]"></i>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
