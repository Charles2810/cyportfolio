const Services = () => {
  const services = [
    {
      icon: 'bi-code-slash',
      title: 'Desarrollo Web & CMS',
      description:
        'Sitios y aplicaciones web responsivas con React, Vite, Next.js, Tailwind CSS y WordPress, priorizando rendimiento, usabilidad y conversión.',
    },
    {
      icon: 'bi-database',
      title: 'Backend & Bases de Datos',
      description:
        'Desarrollo de servicios y APIs con Node.js y Python (Flask), junto con gestión y modelado de datos en PostgreSQL, SQL Server y Supabase.',
    },
    {
      icon: 'bi-clipboard-check',
      title: 'QA, UX & Mejora Continua',
      description:
        'Pruebas funcionales, detección de mejoras de experiencia de usuario (UX), documentación técnica y soporte continuo tras cada entrega.',
    },
    {
      icon: 'bi-people',
      title: 'Producto & Clientes',
      description:
        'Levantamiento de requerimientos, demostraciones interactivas de plataformas digitales y acompañamiento directo hasta su lanzamiento.',
    },
  ]

  return (
    <section id="servicios" className="py-20 px-6 border-b border-black dark:border-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight">
          SERVICIOS
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 border border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
            >
              <i className={`${service.icon} text-4xl mb-4 block`}></i>
              <h3 className="text-xl font-bold mb-3 uppercase tracking-wider">{service.title}</h3>
              <p className="opacity-80">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
