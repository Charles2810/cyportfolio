import { useMemo, useState } from 'react'

const INITIAL_RECORDS = [
  { id: 'AT-2041', client: 'Importadora Sur', type: 'Ingreso', area: 'Logística', status: 'Completado', date: '2026-12-28' },
  { id: 'AT-2042', client: 'Distribuidora Oriente', type: 'Despacho', area: 'Operaciones', status: 'En revisión', date: '2026-12-29' },
  { id: 'AT-2043', client: 'Grupo Andino SRL', type: 'Registro', area: 'Administración', status: 'Pendiente', date: '2026-12-30' },
  { id: 'AT-2044', client: 'Comercial Norte', type: 'Despacho', area: 'Logística', status: 'Completado', date: '2026-12-30' },
]

const STATUS_OPTIONS = ['Todos', 'Pendiente', 'En revisión', 'Completado']

const AndinaTradeDemo = () => {
  const [records, setRecords] = useState(INITIAL_RECORDS)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [form, setForm] = useState({ client: '', type: 'Registro', area: 'Operaciones' })

  const filtered = useMemo(() => {
    return records.filter((rec) => {
      const matchStatus = statusFilter === 'Todos' || rec.status === statusFilter
      const q = query.trim().toLowerCase()
      const matchQuery =
        !q ||
        rec.id.toLowerCase().includes(q) ||
        rec.client.toLowerCase().includes(q) ||
        rec.area.toLowerCase().includes(q)
      return matchStatus && matchQuery
    })
  }, [records, query, statusFilter])

  const counts = {
    total: records.length,
    pending: records.filter((r) => r.status === 'Pendiente').length,
    done: records.filter((r) => r.status === 'Completado').length,
  }

  const cycleStatus = (id) => {
    const order = ['Pendiente', 'En revisión', 'Completado']
    setRecords((prev) =>
      prev.map((rec) => {
        if (rec.id !== id) return rec
        const next = order[(order.indexOf(rec.status) + 1) % order.length]
        return { ...rec, status: next }
      })
    )
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.client.trim()) return
    const nextNum = 2041 + records.length
    setRecords((prev) => [
      {
        id: `AT-${nextNum}`,
        client: form.client.trim(),
        type: form.type,
        area: form.area,
        status: 'Pendiente',
        date: '2026-12-30',
      },
      ...prev,
    ])
    setForm({ client: '', type: 'Registro', area: 'Operaciones' })
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 border border-black/40 dark:border-white/40 bg-gray-50 dark:bg-gray-950">
          <p className="text-[10px] uppercase tracking-wider text-gray-500">Registros</p>
          <p className="text-lg font-bold">{counts.total}</p>
        </div>
        <div className="p-3 border border-black/40 dark:border-white/40 bg-gray-50 dark:bg-gray-950">
          <p className="text-[10px] uppercase tracking-wider text-gray-500">Pendientes</p>
          <p className="text-lg font-bold">{counts.pending}</p>
        </div>
        <div className="p-3 border border-black/40 dark:border-white/40 bg-gray-50 dark:bg-gray-950">
          <p className="text-[10px] uppercase tracking-wider text-gray-500">Completados</p>
          <p className="text-lg font-bold">{counts.done}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por código, cliente o área..."
          className="flex-1 px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto border border-black/40 dark:border-white/40">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-black/40 dark:border-white/40 bg-gray-100 dark:bg-gray-900">
            <tr>
              <th className="p-2.5">Código</th>
              <th className="p-2.5">Cliente / Referencia</th>
              <th className="p-2.5">Tipo</th>
              <th className="p-2.5">Área</th>
              <th className="p-2.5 text-right">Estado (clic)</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((rec) => (
              <tr key={rec.id} className="border-b border-black/15 dark:border-white/15 last:border-b-0">
                <td className="p-2.5 font-mono text-[11px]">{rec.id}</td>
                <td className="p-2.5 font-semibold">{rec.client}</td>
                <td className="p-2.5 opacity-80">{rec.type}</td>
                <td className="p-2.5 opacity-80">{rec.area}</td>
                <td className="p-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => cycleStatus(rec.id)}
                    className={`px-2 py-0.5 text-[10px] border uppercase tracking-wider transition-colors ${
                      rec.status === 'Completado'
                        ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                        : 'border-black/50 dark:border-white/50 hover:border-black dark:hover:border-white'
                    }`}
                  >
                    {rec.status}
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No hay registros con el filtro actual.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleAdd} className="grid sm:grid-cols-5 gap-2 pt-2 border-t border-black/20 dark:border-white/20">
        <input
          type="text"
          value={form.client}
          onChange={(e) => setForm({ ...form, client: e.target.value })}
          placeholder="Nuevo cliente o referencia..."
          className="sm:col-span-2 px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="px-2 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        >
          <option value="Registro">Registro</option>
          <option value="Ingreso">Ingreso</option>
          <option value="Despacho">Despacho</option>
        </select>
        <select
          value={form.area}
          onChange={(e) => setForm({ ...form, area: e.target.value })}
          className="px-2 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        >
          <option value="Operaciones">Operaciones</option>
          <option value="Logística">Logística</option>
          <option value="Administración">Administración</option>
        </select>
        <button
          type="submit"
          className="py-2 px-3 bg-black text-white dark:bg-white dark:text-black text-xs uppercase tracking-wider font-semibold"
        >
          + Registrar
        </button>
      </form>
    </div>
  )
}

export default AndinaTradeDemo
