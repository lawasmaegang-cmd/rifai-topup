'use client'
import { useState, useEffect } from 'react'

type Product = {
  id: number
  name: string
  nominal: number
  modalPrice: number
  sellingPrice: number
  isActive: boolean
}

type Game = {
  id: number
  name: string
  isActive: boolean
  products: Product[]
}

const formatRupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')

export default function ProdukPage() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState<number | null>(null)

  async function fetchData() {
    setLoading(true)
    const res = await fetch('/api/admin/produk')
    const data = await res.json()
    if (data.success) setGames(data.games)
    setLoading(false)
  }

  useEffect(() => { fetchData() }, [])

  async function updateGame(id: number, isActive: boolean) {
    await fetch('/api/admin/produk', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'game', id, data: { isActive } }),
    })
    await fetchData()
  }

  async function updateProduct(id: number, field: string, value: any) {
    setSavingId(id)
    await fetch('/api/admin/produk', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'product', id, data: { [field]: value } }),
    })
    setSavingId(null)
    await fetchData()
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-white">🎮 Kelola Game & Produk</h1>

      {loading && (
        <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-white/60">
          Memuat data...
        </div>
      )}

      {!loading && games.map((game) => (
        <div key={game.id} className="mb-8 rounded-xl border border-white/10 bg-white/5 p-6">
          {/* Header Game */}
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-white">{game.name}</h2>
              <span className={`rounded-full px-2 py-1 text-xs font-medium ${game.isActive ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                {game.isActive ? 'Aktif' : 'Nonaktif'}
              </span>
            </div>
            <label className="flex cursor-pointer items-center gap-2">
              <span className="text-sm text-white/70">Game Aktif?</span>
              <input
                type="checkbox"
                checked={game.isActive}
                onChange={(e) => updateGame(game.id, e.target.checked)}
                className="h-5 w-5 accent-purple-500"
              />
            </label>
          </div>

          {/* Tabel Produk */}
          {game.products.length === 0 ? (
            <p className="text-sm text-white/50">Belum ada produk untuk game ini.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 text-xs uppercase text-white/60">
                  <tr>
                    <th className="p-2">Nama Produk</th>
                    <th className="p-2">Nominal</th>
                    <th className="p-2">Harga Modal</th>
                    <th className="p-2">Harga Jual</th>
                    <th className="p-2">Margin</th>
                    <th className="p-2">Aktif</th>
                  </tr>
                </thead>
                <tbody>
                  {game.products.map((p) => {
                    const margin = p.sellingPrice - p.modalPrice
                    return (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-2 font-medium text-white">{p.name}</td>
                        <td className="p-2 text-white/70">{p.nominal}</td>
                        <td className="p-2">
                          <input
                            type="number"
                            defaultValue={p.modalPrice}
                            onBlur={(e) => updateProduct(p.id, 'modalPrice', e.target.value)}
                            className="w-24 rounded border border-white/15 bg-black/30 px-2 py-1 text-xs text-white"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            defaultValue={p.sellingPrice}
                            onBlur={(e) => updateProduct(p.id, 'sellingPrice', e.target.value)}
                            className="w-24 rounded border border-white/15 bg-black/30 px-2 py-1 text-xs text-white"
                          />
                        </td>
                        <td className={`p-2 font-semibold ${margin > 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {formatRupiah(margin)}
                        </td>
                        <td className="p-2">
                          <input
                            type="checkbox"
                            checked={p.isActive}
                            onChange={(e) => updateProduct(p.id, 'isActive', e.target.checked)}
                            className="h-4 w-4 accent-purple-500"
                          />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}