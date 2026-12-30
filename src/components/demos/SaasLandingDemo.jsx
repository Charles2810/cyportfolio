import { useState } from 'react'

const SaasLandingDemo = () => {
  const [billing, setBilling] = useState('monthly')
  const [viewport, setViewport] = useState('desktop')
  const [selectedPlan, setSelectedPlan] = useState('Pro')

  const plans = [
    {
      name: 'Starter',
      monthly: 19,
      yearly: 15,
      desc: 'Para equipos pequeños que lanzan su primera operación.',
      features: ['Hasta 3 usuarios', 'Panel operativo básico', 'Soporte por correo'],
    },
    {
      name: 'Pro',
      monthly: 49,
      yearly: 39,
      highlight: true,
      desc: 'Ideal para pymes que buscan automatización y métricas.',
      features: ['Usuarios ilimitados', 'Reportes SQL exportables', 'Soporte prioritario'],
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/20 dark:border-white/20 pb-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="uppercase tracking-wider font-bold">Facturación:</span>
          {['monthly', 'yearly'].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setBilling(mode)}
              className={`px-2.5 py-1 border text-[11px] uppercase ${
                billing === mode
                  ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                  : 'border-black/40 dark:border-white/40'
              }`}
            >
              {mode === 'monthly' ? 'Mensual' : 'Anual (-20%)'}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-1 text-xs">
          {['desktop', 'mobile'].map((vp) => (
            <button
              key={vp}
              type="button"
              onClick={() => setViewport(vp)}
              className={`px-2.5 py-1 border text-[11px] uppercase ${
                viewport === vp
                  ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                  : 'border-black/40 dark:border-white/40'
              }`}
            >
              <i className={`bi ${vp === 'desktop' ? 'bi-laptop' : 'bi-phone'} mr-1`}></i>
              {vp === 'desktop' ? 'Escritorio' : 'Móvil'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <div
          className={`w-full transition-all duration-300 border border-black/40 dark:border-white/40 p-4 space-y-4 ${
            viewport === 'mobile' ? 'max-w-xs' : 'max-w-full'
          }`}
        >
          <div className="text-center p-4 bg-gray-50 dark:bg-gray-950 border border-black/20 dark:border-white/20">
            <p className="text-[10px] uppercase tracking-widest opacity-60">Hero SaaS</p>
            <h4 className="text-lg font-bold mt-1">Centraliza tu operación en un solo panel</h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              Vista previa responsiva con precios dinámicos y llamada a la acción.
            </p>
          </div>

          <div className={`grid gap-3 ${viewport === 'mobile' ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`p-4 border flex flex-col justify-between gap-3 ${
                  selectedPlan === plan.name
                    ? 'border-2 border-black dark:border-white bg-gray-50 dark:bg-gray-950'
                    : 'border-black/40 dark:border-white/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="font-bold text-sm uppercase">{plan.name}</h5>
                    {plan.highlight && (
                      <span className="text-[9px] px-1.5 py-0.5 bg-black text-white dark:bg-white dark:text-black uppercase">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold mb-1">
                    ${billing === 'monthly' ? plan.monthly : plan.yearly}
                    <span className="text-xs font-normal opacity-70">/mes</span>
                  </p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 mb-3">{plan.desc}</p>
                  <ul className="space-y-1 text-[11px]">
                    {plan.features.map((f) => (
                      <li key={f}>✓ {f}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`w-full py-2 text-[11px] uppercase tracking-wider border ${
                    selectedPlan === plan.name
                      ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                      : 'border-black/50 dark:border-white/50'
                  }`}
                >
                  {selectedPlan === plan.name ? 'Plan seleccionado' : `Elegir ${plan.name}`}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SaasLandingDemo
