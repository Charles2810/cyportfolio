import { useEffect, useState } from 'react'

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const fullText = 'Transformando ideas en soluciones digitales'

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 45)

    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 border-b border-black dark:border-white"
    >
      <div className="text-center max-w-4xl">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 md:w-32 md:h-32 border-4 border-black dark:border-white flex items-center justify-center font-bold text-4xl md:text-5xl">
              CY
            </div>
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full animate-pulse" title="Disponible para proyectos"></div>
          </div>
        </div>

        <p className="text-xs md:text-sm uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-4 flex items-center justify-center gap-2">
          <i className="bi bi-geo-alt"></i>
          Santa Cruz de la Sierra, Bolivia
        </p>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
          Charles Yourdan Conde Ugarteche
        </h1>

        <p className="text-base md:text-xl mb-6 font-medium text-gray-700 dark:text-gray-300">
          Estudiante de Ingeniería de Sistemas | Desarrollador Web &amp; Soluciones Digitales
        </p>

        <p className="text-lg md:text-2xl mb-10 min-h-[2rem] font-light">
          {displayText}
          <span className="animate-pulse">|</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href="#proyectos"
            className="px-8 py-3 bg-black text-white dark:bg-white dark:text-black hover:opacity-80 transition-all duration-300 uppercase tracking-wider text-sm font-semibold"
          >
            Ver Proyectos
          </a>
          <a
            href="/CV-Charles-Conde.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 uppercase tracking-wider text-sm font-semibold"
          >
            <i className="bi bi-file-earmark-pdf"></i>
            Ver CV
          </a>
          <a
            href="#contacto"
            className="px-8 py-3 border-2 border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 uppercase tracking-wider text-sm font-semibold"
          >
            Contactar
          </a>
        </div>

        <div className="flex items-center justify-center gap-6 text-sm uppercase tracking-wider">
          <a
            href="https://github.com/Charles2810"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:opacity-50 transition-opacity"
          >
            <i className="bi bi-github text-lg"></i> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/charles-yourdan-conde-ugarteche-7068a2173"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:opacity-50 transition-opacity"
          >
            <i className="bi bi-linkedin text-lg"></i> LinkedIn
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 hover:opacity-50 transition-opacity"
          >
            <i className="bi bi-envelope text-lg"></i> Correo
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
