import { useEffect, useState } from 'react'

const RemotionKitDemo = () => {
  const [edition, setEdition] = useState('pro')
  const [hookText, setHookText] = useState('3 errores que frenan tu web en producción')
  const [scene, setScene] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [theme, setTheme] = useState('mono')

  const scenes =
    edition === 'pro'
      ? [
          { name: 'Intro Hook', duration: '00:00 - 00:03', text: hookText },
          { name: 'Subtítulos Dinámicos', duration: '00:03 - 00:12', text: 'Optimiza imágenes, rutas base y caché.' },
          { name: 'Dato Clave', duration: '00:12 - 00:18', text: '+45% velocidad percibida en móvil.' },
          { name: 'CTA Final', duration: '00:18 - 00:22', text: 'Guarda este video y sígueme.' },
        ]
      : [
          { name: 'Intro Hook', duration: '00:00 - 00:04', text: hookText },
          { name: 'Subtítulos', duration: '00:04 - 00:14', text: 'Plantilla lista para Reels y Shorts.' },
          { name: 'CTA', duration: '00:14 - 00:18', text: 'Link en bio.' },
        ]

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % scenes.length)
    }, 1800)
    return () => clearInterval(timer)
  }, [playing, scenes.length])

  useEffect(() => {
    setScene(0)
  }, [edition])

  const currentScene = scenes[scene] || scenes[0]

  const previewClass =
    theme === 'mono'
      ? 'bg-black text-white border-white'
      : theme === 'paper'
      ? 'bg-white text-black border-black'
      : 'bg-zinc-900 text-emerald-300 border-emerald-400'

  return (
    <div className="grid md:grid-cols-2 gap-6 items-start">
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-wider font-bold mb-2">Edición del kit</p>
          <div className="flex gap-2">
            {['lite', 'pro'].map((ed) => (
              <button
                key={ed}
                type="button"
                onClick={() => setEdition(ed)}
                className={`px-4 py-1.5 text-xs uppercase tracking-wider border ${
                  edition === ed
                    ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                    : 'border-black/40 dark:border-white/40'
                }`}
              >
                {ed === 'pro' ? 'Pro (4 escenas)' : 'Lite (3 escenas)'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="remotion-hook" className="block text-xs uppercase tracking-wider font-bold mb-2">
            Texto del Hook (en vivo)
          </label>
          <input
            id="remotion-hook"
            type="text"
            value={hookText}
            onChange={(e) => setHookText(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
          />
        </div>

        <div>
          <p className="text-xs uppercase tracking-wider font-bold mb-2">Tema visual</p>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'mono', label: 'Dark Mono' },
              { id: 'paper', label: 'Light Clean' },
              { id: 'code', label: 'Terminal' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`px-3 py-1 text-[11px] border ${
                  theme === t.id
                    ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                    : 'border-black/40 dark:border-white/40'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-wider font-bold">Timeline</p>
          {scenes.map((sc, i) => (
            <button
              key={sc.name}
              type="button"
              onClick={() => {
                setPlaying(false)
                setScene(i)
              }}
              className={`w-full px-3 py-2 text-left text-xs border flex justify-between ${
                i === scene
                  ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                  : 'border-black/30 dark:border-white/30'
              }`}
            >
              <span>{i + 1}. {sc.name}</span>
              <span className="opacity-70">{sc.duration}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="w-full py-2.5 bg-black text-white dark:bg-white dark:text-black text-xs uppercase tracking-wider font-semibold"
        >
          {playing ? '❚❚ Pausar preview' : '▶ Reproducir secuencia'}
        </button>
      </div>

      <div className="flex justify-center">
        <div className={`w-56 h-96 border-2 p-5 flex flex-col justify-between transition-colors duration-300 ${previewClass}`}>
          <div className="flex justify-between text-[10px] uppercase tracking-widest opacity-70">
            <span>9:16 · 1080×1920</span>
            <span>{edition.toUpperCase()}</span>
          </div>

          <div className="text-center space-y-3">
            <span className="inline-block text-[10px] px-2 py-0.5 border border-current uppercase tracking-widest">
              {currentScene.name}
            </span>
            <p className="text-base font-bold leading-snug">{currentScene.text}</p>
          </div>

          <div className="space-y-2">
            <div className="w-full h-1.5 bg-current/20 overflow-hidden">
              <div
                className="h-full bg-current transition-all duration-300"
                style={{ width: `${((scene + 1) / scenes.length) * 100}%` }}
              />
            </div>
            <p className="text-[10px] text-center opacity-70">
              Escena {scene + 1} de {scenes.length} · {currentScene.duration}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RemotionKitDemo
