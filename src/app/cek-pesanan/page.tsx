'use client'
import { useState } from 'react'

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  PAID: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  PROCESSING: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  SUCCESS: 'bg-green-500/20 text-green-300 border-green-500/30',
  FAILED: 'bg-red-500/20 text-red-300 border-red-500/30',
  EXPIRED: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
  REFUNDED: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
}

const formatRupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')
const formatDate = (d: string) => new Date(d).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })

export default function CekPesananPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [phone, setPhone] = useState('')
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    const res = await fetch(`/api/public/order?orderNumber=${encodeURIComponent(orderNumber)}&phone=${encodeURIComponent(phone)}`)
    const data = await res.json()
    setLoading(false)

    if (res.ok) {
      setResult(data.order)
    } else {
      setError(data.error || 'Terjadi kesalahan')
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">🔍 Cek Status Pesanan</h1>
        <p className="text-white/60">Masukkan nomor pesanan dan nomor WhatsApp Anda untuk melihat status.</p>
      </div>

      <form onSubmit={handleSearch} className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl space-y-4">
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">Nomor Pesanan</label>
          <input
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            placeholder="Contoh: INV-123456"
            required
            className="w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-white outline-none focus:border-purple-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">Nomor WhatsApp / HP</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Contoh: 08123456789"
            required
            className="w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-white outline-none focus:border-purple-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-purple-600 py-3 font-bold text-white hover:bg-purple-700 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Mencari...' : 'Cari Pesanan'}
        </button>
      </form>

      {error && (
        <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-center text-red-300">
          ⚠️ {error}
        </div>
      )}

      {result && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
            <h2 className="text-xl font-bold text-white">Detail Pesanan</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-bold border ${STATUS_COLORS[result.status] || 'bg-gray-500/20 text-gray-300'}`}>
              {result.status}
            </span>
          </div>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-white/60">Game</span>
              <span className="font-medium text-white">{result.gameName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Produk</span>
              <span className="font-medium text-white">{result.productName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">User ID</span>
              <span className="font-medium text-white">{result.accountUserId} {result.accountZone && `(${result.accountZone})`}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Tanggal</span>
              <span className="font-medium text-white">{formatDate(result.createdAt)}</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-white/10 mt-3">
              <span className="text-white/80 font-bold">Total Bayar</span>
              <span className="font-bold text-green-400 text-lg">{formatRupiah(result.finalAmount)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}