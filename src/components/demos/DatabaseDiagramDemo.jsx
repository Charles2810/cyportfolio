import { useState } from 'react'

const TABLES = [
  {
    name: 'categorias',
    x: 10,
    y: 12,
    columns: [
      { name: 'id', type: 'SERIAL', key: 'PK' },
      { name: 'nombre', type: 'VARCHAR(80)', key: null },
      { name: 'activo', type: 'BOOLEAN', key: null },
    ],
    relations: ['productos'],
    sql: `CREATE TABLE categorias (\n  id SERIAL PRIMARY KEY,\n  nombre VARCHAR(80) NOT NULL,\n  activo BOOLEAN DEFAULT TRUE\n);`,
  },
  {
    name: 'proveedores',
    x: 10,
    y: 52,
    columns: [
      { name: 'id', type: 'SERIAL', key: 'PK' },
      { name: 'razon_social', type: 'VARCHAR(120)', key: null },
      { name: 'telefono', type: 'VARCHAR(30)', key: null },
    ],
    relations: ['productos'],
    sql: `CREATE TABLE proveedores (\n  id SERIAL PRIMARY KEY,\n  razon_social VARCHAR(120) NOT NULL,\n  telefono VARCHAR(30)\n);`,
  },
  {
    name: 'productos',
    x: 41,
    y: 32,
    columns: [
      { name: 'id', type: 'SERIAL', key: 'PK' },
      { name: 'sku', type: 'VARCHAR(32)', key: 'UQ' },
      { name: 'nombre', type: 'VARCHAR(120)', key: null },
      { name: 'categoria_id', type: 'INT', key: 'FK' },
      { name: 'proveedor_id', type: 'INT', key: 'FK' },
      { name: 'stock_actual', type: 'INT', key: null },
    ],
    relations: ['categorias', 'proveedores', 'movimientos'],
    sql: `SELECT p.sku, p.nombre, c.nombre AS categoria, p.stock_actual\nFROM productos p\nJOIN categorias c ON c.id = p.categoria_id\nWHERE p.stock_actual <= 5;`,
  },
  {
    name: 'usuarios',
    x: 72,
    y: 12,
    columns: [
      { name: 'id', type: 'UUID', key: 'PK' },
      { name: 'nombre', type: 'VARCHAR(100)', key: null },
      { name: 'rol', type: 'VARCHAR(20)', key: null },
    ],
    relations: ['movimientos'],
    sql: `CREATE TABLE usuarios (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  nombre VARCHAR(100) NOT NULL,\n  rol VARCHAR(20) NOT NULL\n);`,
  },
  {
    name: 'movimientos',
    x: 72,
    y: 52,
    columns: [
      { name: 'id', type: 'SERIAL', key: 'PK' },
      { name: 'producto_id', type: 'INT', key: 'FK' },
      { name: 'usuario_id', type: 'UUID', key: 'FK' },
      { name: 'tipo', type: 'VARCHAR(12)', key: null },
      { name: 'cantidad', type: 'INT', key: null },
    ],
    relations: ['productos', 'usuarios'],
    sql: `SELECT m.tipo, m.cantidad, u.nombre AS responsable\nFROM movimientos m\nJOIN usuarios u ON u.id = m.usuario_id\nORDER BY m.id DESC LIMIT 10;`,
  },
]

const EDGES = [
  ['categorias', 'productos'],
  ['proveedores', 'productos'],
  ['productos', 'movimientos'],
  ['usuarios', 'movimientos'],
]

const DatabaseDiagramDemo = () => {
  const [selectedName, setSelectedName] = useState('productos')
  const [copied, setCopied] = useState(false)

  const selected = TABLES.find((t) => t.name === selectedName) || TABLES[0]

  const isEdgeHighlighted = (a, b) =>
    a === selectedName || b === selectedName

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(selected.sql)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p className="text-gray-600 dark:text-gray-400">
          Haz clic en cualquier tabla para resaltar sus relaciones <strong>PK / FK</strong> y ver el SQL.
        </p>
        <span className="px-2 py-0.5 border border-current text-[10px] uppercase tracking-wider">
          PostgreSQL Schema
        </span>
      </div>

      {/* Desktop interactive canvas */}
      <div className="hidden md:block relative h-80 border border-black/40 dark:border-white/40 bg-gray-50 dark:bg-gray-950 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
          {EDGES.map(([from, to]) => {
            const t1 = TABLES.find((t) => t.name === from)
            const t2 = TABLES.find((t) => t.name === to)
            const highlighted = isEdgeHighlighted(from, to)
            return (
              <line
                key={`${from}-${to}`}
                x1={t1.x + 12}
                y1={t1.y + 14}
                x2={t2.x + 12}
                y2={t2.y + 14}
                stroke="currentColor"
                strokeWidth={highlighted ? 0.8 : 0.35}
                strokeDasharray={highlighted ? '' : '1.5 1.5'}
                className={highlighted ? 'opacity-100' : 'opacity-30'}
              />
            )
          })}
        </svg>

        {TABLES.map((table) => {
          const active = table.name === selectedName
          const related = selected.relations.includes(table.name)
          return (
            <button
              key={table.name}
              type="button"
              onClick={() => setSelectedName(table.name)}
              style={{ left: `${table.x}%`, top: `${table.y}%` }}
              className={`absolute z-10 w-44 text-left border text-[11px] transition-all ${
                active
                  ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-md z-20'
                  : related
                  ? 'bg-white dark:bg-black text-black dark:text-white border-black dark:border-white z-20'
                  : 'bg-white dark:bg-black text-black/60 dark:text-white/60 border-black/30 dark:border-white/30 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white'
              }`}
            >
              <div className="px-2.5 py-1.5 border-b border-current/25 font-bold uppercase tracking-wider flex justify-between items-center">
                <span>{table.name}</span>
                <i className="bi bi-table text-[10px]"></i>
              </div>
              <div className="p-2 space-y-0.5 font-mono text-[10px]">
                {table.columns.slice(0, 4).map((col) => (
                  <div key={col.name} className="flex justify-between gap-2">
                    <span>
                      {col.key ? `[${col.key}] ` : ''}
                      {col.name}
                    </span>
                    <span className="opacity-60">{col.type}</span>
                  </div>
                ))}
                {table.columns.length > 4 && (
                  <p className="opacity-50">+{table.columns.length - 4} más...</p>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Mobile selector fallback */}
      <div className="flex flex-wrap gap-2 md:hidden">
        {TABLES.map((table) => (
          <button
            key={table.name}
            type="button"
            onClick={() => setSelectedName(table.name)}
            className={`px-3 py-1.5 text-xs border uppercase tracking-wider ${
              table.name === selectedName
                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white font-semibold'
                : 'border-black/40 dark:border-white/40'
            }`}
          >
            {table.name}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 border border-black/40 dark:border-white/40">
          <div className="flex items-center justify-between mb-2">
            <h5 className="text-xs font-bold uppercase tracking-wider">
              Tabla: {selected.name}
            </h5>
            <span className="text-[10px] opacity-70">
              Relaciones: {selected.relations.join(', ')}
            </span>
          </div>
          <ul className="space-y-1.5 text-xs font-mono">
            {selected.columns.map((col) => (
              <li
                key={col.name}
                className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-1 last:border-b-0"
              >
                <span>
                  {col.key && (
                    <span className="mr-1.5 px-1 py-0.5 text-[9px] border border-current">
                      {col.key}
                    </span>
                  )}
                  {col.name}
                </span>
                <span className="opacity-70">{col.type}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 border border-black/40 dark:border-white/40 bg-gray-100 dark:bg-gray-900 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider">SQL de ejemplo</span>
              <button
                type="button"
                onClick={handleCopySql}
                className="text-[10px] px-2 py-0.5 border border-current uppercase hover:opacity-70"
              >
                {copied ? 'Copiado ✓' : 'Copiar'}
              </button>
            </div>
            <pre className="text-[11px] font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {selected.sql}
            </pre>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DatabaseDiagramDemo
