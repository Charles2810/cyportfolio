const Footer = () => {
  return (
    <footer className="py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-black dark:border-white flex items-center justify-center font-bold text-xs">
              CY
            </div>
            <p className="text-xs sm:text-sm uppercase tracking-wider text-center md:text-left">
              © 2026 Charles Yourdan Conde Ugarteche
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm uppercase tracking-wider">
            <a
              href="https://github.com/Charles2810"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-50 transition-opacity flex items-center gap-2"
            >
              <i className="bi bi-github"></i> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/charles-yourdan-conde-ugarteche-7068a2173"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-50 transition-opacity flex items-center gap-2"
            >
              <i className="bi bi-linkedin"></i> LinkedIn
            </a>
            <a
              href="mailto:condecharles28@gmail.com"
              className="hover:opacity-50 transition-opacity flex items-center gap-2"
            >
              <i className="bi bi-envelope"></i> Correo
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
