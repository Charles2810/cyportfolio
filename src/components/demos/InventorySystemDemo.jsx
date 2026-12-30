import { useMemo, useState } from 'react'

const INITIAL_ITEMS = [
  { id: 'SKU-101', name: 'Router Wi-Fi 6 AX3000', category: 'Redes', stock: 14, minStock: 5, price: 85 },
  { id: 'SKU-102', name: 'SSD NVMe 1TB', category: 'Hardware', stock: 3, minStock: 6, price: 72 },
  { id: 'SKU-103', name: 'Teclado Mecánico 75%', category: 'Periféricos', stock: 9, minStock: 4, price: 64 },
  { id: 'SKU-104', name: 'Cable HDMI 2.1 (2m)', category: 'Accesorios', stock: 2, minStock: 10, price: 12 },
  { id: 'SKU-105', name: 'Monitor IPS 24"', category: 'Hardware', stock: 6, minStock: 3, price: 155 },
]

const InventorySystemDemo = () => {
  const [items, setItems] = useState(INITIAL_ITEMS)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todas')
  const [newItem, setNewItem] = useState({ name: '', category: 'Hardware', stock: 5, price: 25 })

  const categories = ['Todas', 'Hardware', 'Redes', 'Periféricos', 'Accesorios']

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCat = category === 'Todas' || item.category === category
      const matchQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.id.toLowerCase().includes(query.toLowerCase())
      return matchCat && matchQuery
    })
  }, [items, query, category])

  const totalUnits = items.reduce((acc, i) => acc + i.stock, 0)
  const lowStockCount = items.filter((i) => i.stock <= i.minStock).length
  const totalValue = items.reduce((acc, i) => acc + i.stock * i.price, 0)

  const adjustStock = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, stock: Math.max(0, item.stock + delta) } : item
      )
    )
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newItem.name.trim()) return
    const nextNum = 101 + items.length
    setItems((prev) => [
      {
        id: `SKU-${nextNum}`,
        name: newItem.name.trim(),
        category: newItem.category,
        stock: Math.max(0, Number(newItem.stock) || 0),
        minStock: 4,
        price: Math.max(0, Number(newItem.price) || 0),
      },
      ...prev,
    ])
    setNewItem({ name: '', category: 'Hardware', stock: 5, price: 25 })
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 border border-black/40 dark:border-white/40 bg-gray-50 dark:bg-gray-950">
          <p className="text-[10px] uppercase tracking-wider text-gray-500">Unidades</p>
          <p className="text-lg font-bold">{totalUnits}</p>
        </div>
        <div className="p-3 border border-black/40 dark:border-white/40 bg-gray-50 dark:bg-gray-950">
          <p className="text-[10px] uppercase tracking-wider text-gray-500">Stock bajo</p>
          <p className={`text-lg font-bold ${lowStockCount > 0 ? 'text-amber-600 dark:text-amber-400' : ''}`}>
            {lowStockCount} alertas
          </p>
        </div>
        <div className="p-3 border border-black/40 dark:border-white/40 bg-gray-50 dark:bg-gray-950">
          <p className="text-[10px] uppercase tracking-wider text-gray-500">Valor est.</p>
          <p className="text-lg font-bold">${totalValue.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre o SKU..."
          className="flex-1 px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto border border-black/40 dark:border-white/40">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-black/40 dark:border-white/40 bg-gray-100 dark:bg-gray-900">
            <tr>
              <th className="p-2.5">SKU</th>
              <th className="p-2.5">Producto</th>
              <th className="p-2.5">Categoría</th>
              <th className="p-2.5 text-center">Stock</th>
              <th className="p-2.5 text-right">Precio</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => {
              const isLow = item.stock <= item.minStock
              return (
                <tr key={item.id} className="border-b border-black/15 dark:border-white/15 last:border-b-0">
                  <td className="p-2.5 font-mono text-[11px]">{item.id}</td>
                  <td className="p-2.5">
                    <span className="font-semibold">{item.name}</span>
                    {isLow && (
                      <span className="ml-2 text-[9px] px-1.5 py-0.5 border border-amber-600 text-amber-600 dark:border-amber-400 dark:text-amber-400 uppercase">
                        Bajo
                      </span>
                    )}
                  </td>
                  <td className="p-2.5 opacity-80">{item.category}</td>
                  <td className="p-2.5">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustStock(item.id, -1)}
                        className="w-6 h-6 border border-current hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                        aria-label={`Reducir stock de ${item.name}`}
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-bold">{item.stock}</span>
                      <button
                        type="button"
                        onClick={() => adjustStock(item.id, 1)}
                        className="w-6 h-6 border border-current hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black"
                        aria-label={`Aumentar stock de ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="p-2.5 text-right font-mono">${item.price}</td>
                </tr>
              )
            })}
            {filteredItems.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  Sin resultados para la búsqueda actual.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleAdd} className="grid sm:grid-cols-5 gap-2 pt-2 border-t border-black/20 dark:border-white/20">
        <input
          type="text"
          value={newItem.name}
          onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          placeholder="Nuevo producto..."
          className="sm:col-span-2 px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        />
        <select
          value={newItem.category}
          onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
          className="px-2 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        >
          {categories.filter((c) => c !== 'Todas').map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="0"
          value={newItem.price}
          onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
          placeholder="Precio"
          className="px-3 py-2 text-xs bg-white dark:bg-black border border-black dark:border-white"
        />
        <button
          type="submit"
          className="py-2 px-3 bg-black text-white dark:bg-white dark:text-black text-xs uppercase tracking-wider font-semibold"
        >
          + Agregar
        </button>
      </form>
    </div>
  )
}

export default InventorySystemDemo
