const About = () => {
  const experience = [
    {
      role: 'Desarrollador Web',
      company: 'Freelance / Independiente — Santa Cruz de la Sierra, Bolivia',
      period: 'Enero 2026 – Presente',
      points: [
        'Levantamiento de requerimientos, demostración de soluciones y acompañamiento directo a clientes en el lanzamiento de plataformas digitales.',
        'Diseño, desarrollo y despliegue de sitios y aplicaciones web a medida, priorizando usabilidad, rendimiento y conversión.',
        'Pruebas funcionales, detección de mejoras de experiencia de usuario (UX) y soporte técnico continuo tras la entrega.',
      ],
    },
    {
      role: 'Auxiliar de Traducción',
      company: 'Universidad Privada Domingo Savio (Sede Santa Cruz) — Editorial Universitaria',
      period: 'Julio 2024 – Junio 2026',
      points: [
        'Traducción, revisión estilística y control de calidad de textos académicos y editoriales para publicaciones institucionales.',
        'Coordinación con equipos editoriales para cumplir cronogramas de entrega y estándares de comunicación formal.',
      ],
    },
    {
      role: 'Auxiliar de Desarrollo',
      company: 'Universidad Privada Domingo Savio (UPDS) — Santa Cruz de la Sierra, Bolivia',
      period: 'Febrero 2025 – Diciembre 2025',
      points: [
        'Apoyo en el desarrollo y mantenimiento de aplicaciones web internas y administración de bases de datos institucionales.',
        'Ejecución de pruebas de software, documentación técnica y propuesta de mejoras operativas para usuarios internos.',
      ],
    },
  ]

  const education = [
    {
      title: 'Ingeniería de Sistemas',
      institution: 'Universidad Privada Domingo Savio (UPDS) — Santa Cruz de la Sierra, Bolivia',
      year: 'Julio 2022 – Diciembre 2026',
      detail: 'Formación orientada a ingeniería de software, desarrollo de aplicaciones web, gestión de bases de datos y arquitectura de sistemas.',
    },
  ]

  const techCategories = [
    {
      title: 'Frontend & CMS',
      icon: 'bi-window',
      items: ['React', 'Vite', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript', 'WordPress'],
    },
    {
      title: 'Backend & Lenguajes',
      icon: 'bi-terminal',
      items: ['Node.js', 'Python (Flask)', 'SQL'],
    },
    {
      title: 'Bases de Datos',
      icon: 'bi-database',
      items: ['PostgreSQL', 'SQL Server'],
    },
    {
      title: 'Herramientas & DevOps',
      icon: 'bi-tools',
      items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Supabase'],
    },
  ]

  return (
    <section id="sobre-mi" className="py-20 px-6 border-b border-black dark:border-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight">
          SOBRE MÍ
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          <div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 border-2 border-black dark:border-white flex items-center justify-center font-bold text-xl flex-shrink-0">
                CY
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Charles Yourdan Conde Ugarteche</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Ingeniería de Sistemas | Desarrollador Web &amp; Soluciones Digitales
                </p>
              </div>
            </div>

            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              Estudiante de Ingeniería de Sistemas en etapa de egreso con experiencia práctica en
              desarrollo de aplicaciones web, administración de bases de datos y gestión directa de
              requerimientos con clientes. Combino criterio técnico para evaluar productos digitales
              y proponer mejoras funcionales con habilidades sólidas de comunicación bilingüe y
              orientación a resultados.
            </p>

            <h3 className="text-xl font-bold mb-4 uppercase tracking-wider flex items-center gap-2">
              <i className="bi bi-mortarboard"></i>Educación
            </h3>
            <div className="space-y-4 mb-8">
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-black dark:border-white pl-4">
                  <h4 className="font-semibold">{edu.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{edu.institution}</p>
                  <p className="text-xs text-gray-500 mb-1">{edu.year}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{edu.detail}</p>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-bold mb-4 uppercase tracking-wider flex items-center gap-2">
              <i className="bi bi-translate"></i>Idiomas
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="p-3 border border-black dark:border-white">
                <p className="font-semibold text-sm">Español</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">Nativo</p>
              </div>
              <div className="p-3 border border-black dark:border-white">
                <p className="font-semibold text-sm">Inglés</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Lectura, escritura y traducción editorial profesional
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 uppercase tracking-wider flex items-center gap-2">
              <i className="bi bi-briefcase"></i>Experiencia Laboral
            </h3>
            <div className="space-y-6">
              {experience.map((item, index) => (
                <div key={index} className="border-l-2 border-black dark:border-white pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h4 className="font-bold">{item.role}</h4>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{item.period}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{item.company}</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 dark:text-gray-300">
                    {item.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-8 uppercase tracking-wider flex items-center gap-3">
            <i className="bi bi-layers"></i>Stack Tecnológico
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techCategories.map((category) => (
              <div
                key={category.title}
                className="p-6 border border-black dark:border-white flex flex-col"
              >
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-black/20 dark:border-white/20">
                  <i className={`bi ${category.icon} text-xl`}></i>
                  <h4 className="font-bold text-sm uppercase tracking-wider">{category.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 border border-black dark:border-white text-xs hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
