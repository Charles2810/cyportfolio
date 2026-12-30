import { useState } from 'react'

const UiComponentsDemo = () => {
  const [moduleTab, setModuleTab] = useState('operaciones')
  const [openFaq, setOpenFaq] = useState(0)
  const [notifyEnabled, setNotifyEnabled] = useState(true)
  const [copiedToken, setCopiedToken] = useState(false)

  const modules = {
    operaciones: 'Centraliza pedidos, clientes y seguimiento de estados en un tablero limpio y rápido.',
    analitica: 'Indicadores clave diarios, alertas de rendimiento y exportación lista para dirección.',
    integraciones: 'Conecta formularios web, correo SMTP, Supabase y webhooks sin fricción.',
  }

  const faqs = [
    {
      q: '¿Los componentes son reutilizables en móvil y escritorio?',
      a: 'Sí. Cada bloque está diseñado mobile-first con Tailwind CSS y estados accesibles.',
    },
    {
      q: '¿Funcionan en modo claro y oscuro automáticamente?',
      a: 'Todos los tokens de borde, fondo y texto responden a la variante dark sin código duplicado.',
    },
  ]

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText('<button className="px-4 py-2 border border-black dark:border-white">Acción</button>')
      setCopiedToken(true)
      setTimeout(() => setCopiedToken(false), 1800)
    } catch {
      setCopiedToken(false)
    }
  }

  return (
    <div className="space-y-5">
      {/* Tabs */}
      <div className="space-y-2">
        <p className="text-[11px] uppercase tracking-wider font-bold">1. Tabs de módulos</p>
        <div className="flex flex-wrap gap-2">
          {Object.keys(modules).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setModuleTab(key)}
              className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border ${
                moduleTab === key
                  ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                  : 'border-black/40 dark:border-white/40 hover:border-black dark:hover:border-white'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-700 dark:text-gray-300 p-3 bg-gray-50 dark:bg-gray-950 border border-dashed border-black/30 dark:border-white/30">
          {modules[moduleTab]}
        </p>
      </div>

      {/* Controls & Badges */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-4 border border-black/40 dark:border-white/40 space-y-3">
          <p className="text-[11px] uppercase tracking-wider font-bold">2. Estados & Toggle</p>
          <div className="flex flex-wrap gap-2 text-[10px] uppercase">
            <span className="px-2 py-0.5 bg-black text-white dark:bg-white dark:text-black">Activo</span>
            <span className="px-2 py-0.5 border border-current">En revisión</span>
            <span className="px-2 py-0.5 border border-amber-600 text-amber-600 dark:border-amber-400 dark:text-amber-400">Alerta</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={notifyEnabled}
            onClick={() => setNotifyEnabled((v) => !v)}
            className="flex items-center gap-2 text-xs"
          >
            <span
              className={`w-10 h-5 border border-black dark:border-white flex items-center px-0.5 transition-colors ${
                notifyEnabled ? 'bg-black dark:bg-white justify-end' : 'justify-start'
              }`}
            >
              <span
                className={`w-3.5 h-3.5 ${
                  notifyEnabled ? 'bg-white dark:bg-black' : 'bg-black dark:bg-white'
                }`}
              />
            </span>
            <span>Notificaciones {notifyEnabled ? 'activas' : 'pausadas'}</span>
          </button>
        </div>

        <div className="p-4 border border-black/40 dark:border-white/40 space-y-3">
          <p className="text-[11px] uppercase tracking-wider font-bold">3. Snippet copiable</p>
          <code className="block text-[10px] p-2 bg-gray-100 dark:bg-gray-900 border border-black/20 dark:border-white/20 break-all">
            {'<button className="px-4 py-2 border ...">Acción</button>'}
          </code>
          <button
            type="button"
            onClick={copySnippet}
            className="px-3 py-1.5 text-[11px] border border-black dark:border-white uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
          >
            {copiedToken ? 'Copiado ✓' : 'Copiar componente'}
          </button>
        </div>
      </div>

      {/* Accordion */}
      <div className="space-y-2">
        <p className="text-[11px] uppercase tracking-wider font-bold">4. Acordeón FAQ</p>
        {faqs.map((faq, idx) => (
          <div key={faq.q} className="border border-black/30 dark:border-white/30">
            <button
              type="button"
              onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
              className="w-full px-3 py-2 text-left text-xs font-semibold flex justify-between items-center"
            >
              <span>{faq.q}</span>
              <span>{openFaq === idx ? '−' : '+'}</span>
            </button>
            {openFaq === idx && (
              <p className="px-3 pb-2.5 text-[11px] text-gray-600 dark:text-gray-400">{faq.a}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default UiComponentsDemo
