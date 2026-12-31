import { useState } from 'react'

const EMAIL = 'condecharles28@gmail.com'
const WHATSAPP_URL = 'https://wa.me/59178002997?text=Hola%20Charles%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar.'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Contacto desde portafolio - ${formData.name}`)
    const body = encodeURIComponent(
      `Nombre: ${formData.name}\nCorreo: ${formData.email}\n\nMensaje:\n${formData.message}`
    )
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`
    window.open(gmailUrl, '_blank', 'noopener,noreferrer')
    setStatus('Se abrió Gmail con tu mensaje precargado. También puedes copiar el correo.')
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setStatus(''), 5000)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contacto" className="py-20 px-6 border-b border-black dark:border-white">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight">
          CONTACTO
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Trabajemos juntos</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              ¿Tienes un proyecto en mente o buscas apoyo en desarrollo web y soluciones digitales?
              Escríbeme y conversemos sobre cómo puedo ayudarte.
            </p>

            <div className="space-y-4 text-sm mb-6">
              <div className="flex items-center gap-3">
                <i className="bi bi-geo-alt text-xl"></i>
                <span>Santa Cruz de la Sierra, Bolivia</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <i className="bi bi-envelope text-xl"></i>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-50 transition-opacity break-all"
                >
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-[11px] px-2 py-0.5 border border-black/50 dark:border-white/50 hover:border-black dark:hover:border-white uppercase tracking-wider transition-colors"
                >
                  {copiedEmail ? 'Copiado ✓' : 'Copiar'}
                </button>
              </div>
              <div className="flex items-center gap-3">
                <i className="bi bi-telephone text-xl"></i>
                <a
                  href="tel:+59178002997"
                  className="hover:opacity-50 transition-opacity"
                >
                  +591 78002997
                </a>
              </div>
              <div className="flex items-center gap-3">
                <i className="bi bi-linkedin text-xl"></i>
                <a
                  href="https://www.linkedin.com/in/charles-yourdan-conde-ugarteche-7068a2173"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-50 transition-opacity"
                >
                  LinkedIn — Charles Yourdan Conde
                </a>
              </div>
              <div className="flex items-center gap-3">
                <i className="bi bi-github text-xl"></i>
                <a
                  href="https://github.com/Charles2810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-50 transition-opacity"
                >
                  GitHub — Charles2810
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black text-xs uppercase tracking-wider font-semibold hover:opacity-80 transition-opacity"
              >
                <i className="bi bi-whatsapp text-base"></i>
                Escribir por WhatsApp
                <i className="bi bi-box-arrow-up-right text-[10px]"></i>
              </a>
              <a
                href="/CV-Charles-Conde.pdf"
                download="CV-Charles-Yourdan-Conde-Ugarteche.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-black dark:border-white text-xs uppercase tracking-wider font-semibold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                <i className="bi bi-download"></i>
                Descargar CV
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block mb-2 uppercase text-sm tracking-wider">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-white dark:bg-black border border-black dark:border-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 uppercase text-sm tracking-wider">
                Correo
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-white dark:bg-black border border-black dark:border-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 uppercase text-sm tracking-wider">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-2 bg-white dark:bg-black border border-black dark:border-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-all resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-black text-white dark:bg-white dark:text-black hover:opacity-80 transition-all duration-300 uppercase tracking-wider text-sm font-semibold"
            >
              Enviar Mensaje
            </button>

            {status && (
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">{status}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
