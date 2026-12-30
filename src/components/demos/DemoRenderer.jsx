import { lazy, Suspense } from 'react'

const UrbanProyectosDemo = lazy(() => import('./UrbanProyectosDemo'))
const FichaCambaDemo = lazy(() => import('./FichaCambaDemo'))
const RemotionKitDemo = lazy(() => import('./RemotionKitDemo'))
const AndinaTradeDemo = lazy(() => import('./AndinaTradeDemo'))
const InventorySystemDemo = lazy(() => import('./InventorySystemDemo'))
const DatabaseDiagramDemo = lazy(() => import('./DatabaseDiagramDemo'))
const SaasLandingDemo = lazy(() => import('./SaasLandingDemo'))
const UiComponentsDemo = lazy(() => import('./UiComponentsDemo'))

const DEMO_MAP = {
  urban: { route: 'urbanproyectos.pe', component: UrbanProyectosDemo },
  fichacamba: { route: 'fichacamba.app / pwa', component: FichaCambaDemo },
  remotion: { route: 'remotion studio / faceless-kit', component: RemotionKitDemo },
  andina: { route: 'andina-trade.app / registros', component: AndinaTradeDemo },
  inventory: { route: 'inventario-saas.app / dashboard', component: InventorySystemDemo },
  database: { route: 'schema-explorer / postgresql-er', component: DatabaseDiagramDemo },
  saas: { route: 'saas-landing.app / preview', component: SaasLandingDemo },
  uikit: { route: 'ui-components.app / playground', component: UiComponentsDemo },
}

const DemoRenderer = ({ project }) => {
  const entry = DEMO_MAP[project.demoKey]
  if (!entry) return null

  const DemoComponent = entry.component

  return (
    <div className="mb-8 border-2 border-black dark:border-white">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-black dark:border-white bg-gray-100 dark:bg-gray-900">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-block w-2.5 h-2.5 rounded-full border border-current"></span>
          <span className="inline-block w-2.5 h-2.5 rounded-full border border-current"></span>
          <span className="inline-block w-2.5 h-2.5 rounded-full border border-current"></span>
          <span className="ml-2 font-mono opacity-80">{entry.route}</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 border border-current uppercase tracking-widest">
          Demo interactiva
        </span>
      </div>

      <div className="p-4 md:p-6">
        <Suspense
          fallback={
            <div className="py-12 text-center text-xs uppercase tracking-widest opacity-60">
              Cargando demo interactiva...
            </div>
          }
        >
          <DemoComponent key={project.demoKey} />
        </Suspense>
        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-4">
          * Demo interactiva en el navegador con datos simulados (sin backend ni exposición de repositorios privados).
        </p>
      </div>
    </div>
  )
}

export default DemoRenderer
