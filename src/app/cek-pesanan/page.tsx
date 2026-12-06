'use client'
import { useState } from 'react'

export default function CekPesananPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function cek() {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await fetch('/api/cek-pesanan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber }),
      })
      const data = await res.json()
      if (!res.ok) setError(data.error || 'Gagal')
      else setResult(data.order)
    } finally {
      setLoading(false)
    }
  }

  const statusLabel: Record<string, string> = {
    PENDING: '⏳ Menunggu Pembayaran',
    PAID: '✅ Dibayar',
    PROCESSING: '⚙️ Diproses',
    SUCCESS: '✅ Berhasil',
    FAILED: '❌ Gagal',
    EXPIRED: '⌛ Kedaluwarsa',
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-xl">
      <h1 className="text-3xl font-bold mb-6 text-purple-400">🔍 Cek Pesanan</h1>
      <div className="bg-white/5 rounded-xl p-6 border border-white/10 space-y-4">
        <input
          placeholder="Nomor pesanan (RIFAI-YYYYMMDD-XXXXXX)"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:border-purple-400 outline-none text-white"
        />
        <button
          onClick={cek}
          disabled={loading}
          className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-700 font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Mengecek...' : 'Cek Pesanan'}
        </button>
        {error && <p className="text-red-400">{error}</p>}
        {result && (
          <div className="bg-black/40 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-400">Status</span><b className="text-white">{statusLabel[result.status] || result.status}</b></div>
            <div className="flex justify-between"><span className="text-gray-400">Game</span><span className="text-white">{result.gameName}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Produk</span><span className="text-white">{result.productName}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Total</span><span className="text-cyan-400">Rp{result.finalAmount.toLocaleString('id-ID')}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">User ID</span><span className="text-white">{result.accountUserId}</span></div>
          </div>
        )}
      </div>
    </div>
  )
}