import { useState } from 'react'

const UrbanProyectosDemo = () => {
  const [tab, setTab] = useState('inicio')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [leadForm, setLeadForm] = useState({ name: '', project: 'Torre Urban Norte', email: '' })
  const [leadSent, setLeadSent] = useState(null)

  const properties = [
    { name: 'Torre Urban Norte', city: 'Lima', status: 'En venta', units: '12 dptos disp.' },
    { name: 'Residencial Alameda', city: 'Surco', status: 'Entrega inmediata', units: '4 dptos disp.' },
    { name: 'Edificio Horizonte', city: 'Miraflores', status: 'En planos', units: 'Preventa 2027' },
    { name: 'Parque Central Loft', city: 'San Isidro', status: 'En venta', units: '7 lofts disp.' },
  ]

  const filtered =
    statusFilter === 'Todos'
      ? properties
      : properties.filter((p) => p.status === statusFilter)

  const handleLeadSubmit = (e) => {
    e.preventDefault()
    if (!leadForm.name.trim() || !leadForm.email.trim()) return
    setLeadSent({
      id: `LD-${Math.floor(1000 + Math.random() * 9000)}`,
      name: leadForm.name.trim(),
      project: leadForm.project,
      email: leadForm.email.trim(),
      route: leadForm.project.includes('Norte') ? 'Equipo Comercial Norte' : 'Equipo Ventas Proyectos',
    })
    setLeadForm({ name: '', project: 'Torre Urban Norte', email: '' })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 border-b border-black/20 dark:border-white/20 pb-3">
        {[
          { id: 'inicio', label: 'Inicio' },
          { id: 'proyectos', label: 'Proyectos (Catálogo)' },
          { id: 'leads', label: 'Simulador de Leads' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3 py-1.5 text-xs uppercase tracking-wider border transition-colors ${
              tab === item.id
                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                : 'border-black/40 dark:border-white/40 hover:border-black dark:hover:border-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'inicio' && (
        <div className="space-y-4">
          <div className="p-6 border border-black dark:border-white bg-gray-50 dark:bg-gray-950">
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 border border-current">
              Slider Revolution Hero
            </span>
            <h4 className="text-xl font-bold mt-3">Espacios diseñados para invertir y vivir mejor</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 max-w-xl">
              Sitio corporativo de 12 páginas en WordPress + WPBakery con arquitectura orientada a
              conversión, carga optimizada y panel editable por el equipo interno.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <button
                type="button"
                onClick={() => setTab('proyectos')}
                className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black text-xs uppercase tracking-wider font-semibold"
              >
                Explorar proyectos
              </button>
              <button
                type="button"
                onClick={() => setTab('leads')}
                className="px-4 py-2 border border-black dark:border-white text-xs uppercase tracking-wider"
              >
                Probar formulario lead
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 border border-black/30 dark:border-white/30">
              <p className="text-lg font-bold">12</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500">Páginas</p>
            </div>
            <div className="p-3 border border-black/30 dark:border-white/30">
              <p className="text-lg font-bold">WP</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500">WPBakery CMS</p>
            </div>
            <div className="p-3 border border-black/30 dark:border-white/30">
              <p className="text-lg font-bold">SMTP</p>
              <p className="text-[10px] uppercase tracking-wider text-gray-500">Enrutamiento Leads</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'proyectos' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {['Todos', 'En venta', 'Entrega inmediata', 'En planos'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 text-[11px] border ${
                  statusFilter === st
                    ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                    : 'border-black/40 dark:border-white/40'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map((prop) => (
              <div
                key={prop.name}
                className="p-4 border border-black/40 dark:border-white/40 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="font-bold text-sm">{prop.name}</h5>
                    <span className="text-[10px] px-1.5 py-0.5 border border-current whitespace-nowrap">
                      {prop.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {prop.city} · {prop.units}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLeadForm((prev) => ({ ...prev, project: prop.name }))
                    setTab('leads')
                  }}
                  className="self-start text-xs underline hover:opacity-60"
                >
                  Solicitar brochure →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'leads' && (
        <div className="grid md:grid-cols-2 gap-4">
          <form onSubmit={handleLeadSubmit} className="space-y-3 p-4 border border-black/40 dark:border-white/40">
            <p className="text-xs uppercase tracking-wider font-bold">Formulario web (simulado)</p>
            <input
              type="text"
              placeholder="Nombre completo"
              value={leadForm.name}
              onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
              required
              className="w-full px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
            />
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={leadForm.email}
              onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
              required
              className="w-full px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
            />
            <select
              value={leadForm.project}
              onChange={(e) => setLeadForm({ ...leadForm, project: e.target.value })}
              className="w-full px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
            >
              {properties.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full py-2 bg-black text-white dark:bg-white dark:text-black text-xs uppercase tracking-wider font-semibold"
            >
              Enviar consulta
            </button>
          </form>

          <div className="p-4 border border-dashed border-black/50 dark:border-white/50 flex flex-col justify-center">
            {leadSent ? (
              <div className="space-y-2 text-xs">
                <p className="font-bold uppercase tracking-wider text-green-600 dark:text-green-400">
                  ✓ Notificación enrutada ({leadSent.id})
                </p>
                <p><strong>Prospecto:</strong> {leadSent.name}</p>
                <p><strong>Proyecto:</strong> {leadSent.project}</p>
                <p><strong>Destino automático:</strong> {leadSent.route}</p>
                <p className="text-[11px] text-gray-500">
                  Copia de confirmación enviada a {leadSent.email}.
                </p>
              </div>
            ) : (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Completa el formulario para visualizar cómo el sistema enruta la notificación del
                lead al equipo comercial correspondiente.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default UrbanProyectosDemo
