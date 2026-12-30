import { certificationsData } from '../data/certificationsData'

const Certifications = () => {
  return (
    <section id="certificaciones" className="py-20 px-6 border-b border-black dark:border-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight">
          CERTIFICACIONES
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {certificationsData.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between p-8 border border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 group"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <i className={`bi ${cert.icon} text-3xl`}></i>
                  <span className="text-xs px-2.5 py-1 border border-current uppercase tracking-wider whitespace-nowrap">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3 uppercase tracking-wide">
                  {cert.title}
                </h3>

                <p className="text-sm opacity-80 leading-relaxed mb-4">
                  {cert.issuer}
                </p>

                <div className="space-y-2 text-xs opacity-75 mb-6">
                  <p className="flex items-center gap-2">
                    <i className="bi bi-clock"></i>
                    <span>{cert.duration}</span>
                  </p>
                  {cert.verificationCode && (
                    <p className="flex items-start gap-2 break-all">
                      <i className="bi bi-patch-check mt-0.5 flex-shrink-0"></i>
                      <span>
                        Código de verificación:{' '}
                        <code className="font-mono font-semibold">{cert.verificationCode}</code>
                      </span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-current text-sm uppercase tracking-wider font-semibold hover:opacity-80 transition-opacity"
                >
                  <i className="bi bi-award"></i>
                  Ver certificado
                  <i className="bi bi-box-arrow-up-right text-xs"></i>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
