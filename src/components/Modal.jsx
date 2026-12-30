import { useEffect, useRef } from 'react'
import DemoRenderer from './demos/DemoRenderer'

const Modal = ({ project, onClose, onPrev, onNext, positionLabel }) => {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (!dialog.open) {
      dialog.showModal()
    }

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)

    // Progressive enhancement fallback for light dismiss where closedby is unsupported (e.g. Safari)
    let cleanupFallback = () => {}
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect()
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      }
      let pressedOutside = false
      const onPointerDown = (e) => {
        pressedOutside = outside(e)
      }
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e)) dialog.close()
      }
      dialog.addEventListener('pointerdown', onPointerDown)
      dialog.addEventListener('pointerup', onPointerUp)
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown)
        dialog.removeEventListener('pointerup', onPointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      cleanupFallback()
      if (dialog.open) dialog.close()
    }
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="project-modal-title"
      className="m-auto p-0 bg-white dark:bg-black text-black dark:text-white max-w-5xl w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto border-2 border-black dark:border-white"
    >
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-start gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2">
              {project.category} · Demo en ventana {positionLabel ? `(${positionLabel})` : ''}
            </p>
            <h1
              id="project-modal-title"
              className="text-2xl md:text-3xl font-bold mb-3 uppercase tracking-tight"
            >
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 border border-black dark:border-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="text-2xl px-2 py-1 hover:opacity-50 transition-opacity"
            aria-label="Cerrar demo"
            autoFocus
          >
            ✕
          </button>
        </div>

        <DemoRenderer project={project} />

        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold mb-2 uppercase tracking-wider">El Problema</h2>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{project.problem}</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-2 uppercase tracking-wider">La Solución</h2>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-3">{project.solution}</p>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
              {project.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-2 uppercase tracking-wider">Resultados y Aprendizajes</h2>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{project.results}</p>
            <div className="bg-gray-100 dark:bg-gray-900 p-4 border-l-4 border-black dark:border-white">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Lección clave:</strong> {project.lesson}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/20 dark:border-white/20">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onPrev}
                className="px-4 py-2.5 border border-black dark:border-white text-xs uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                ← Anterior
              </button>
              <button
                type="button"
                onClick={onNext}
                className="px-4 py-2.5 border border-black dark:border-white text-xs uppercase tracking-wider hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
              >
                Siguiente →
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black hover:opacity-80 transition-all duration-300 uppercase tracking-wider text-xs font-semibold"
                >
                  {project.demoLabel || 'Ver sitio'}
                  <i className="bi bi-box-arrow-up-right text-[10px]"></i>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 uppercase tracking-wider text-xs font-semibold"
                >
                  <i className="bi bi-github"></i>
                  Ver Código
                </a>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="px-5 py-2.5 border border-black/40 dark:border-white/40 hover:border-black dark:hover:border-white uppercase tracking-wider text-xs transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default Modal
