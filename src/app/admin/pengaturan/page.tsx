'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const formatRupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')

export default function PengaturanPage() {
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0, pendingOrders: 0 })
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => {
        if (data.success) setStats(data.stats)
        setLoading(false)
      })
  }, [])

  async function handleLogout() {
    if (!confirm('Yakin mau keluar dari Admin Panel?')) return
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-white">⚙️ Pengaturan & Statistik</h1>

      {loading ? (
        <div className="text-white/60">Memuat statistik...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1 */}
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-6">
            <p className="text-sm text-white/60">Total Pesanan</p>
            <p className="mt-2 text-3xl font-bold text-white">{stats.totalOrders}</p>
          </div>
          {/* Card 2 */}
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-green-600/20 to-emerald-600/20 p-6">
            <p className="text-sm text-white/60">Total Pendapatan (Sukses)</p>
            <p className="mt-2 text-3xl font-bold text-green-300">{formatRupiah(stats.totalRevenue)}</p>
          </div>
          {/* Card 3 */}
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-yellow-600/20 to-orange-600/20 p-6">
            <p className="text-sm text-white/60">Menunggu Pembayaran</p>
            <p className="mt-2 text-3xl font-bold text-yellow-300">{stats.pendingOrders}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h2 className="mb-4 text-xl font-bold text-white">Aksi</h2>
        <div className="flex gap-4">
          <a
            href="/"
            target="_blank"
            className="rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-medium text-white hover:bg-white/10"
          >
            🌐 Lihat Website
          </a>
          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-700"
          >
            🚪 Logout Admin
          </button>
        </div>
      </div>
    </div>
  )
}