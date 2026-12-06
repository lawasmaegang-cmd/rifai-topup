'use client'
import { useState, useEffect } from 'react'
import { requireAdmin } from '@/lib/adminAuth'

type Order = {
  id: number
  orderNumber: string
  gameName: string
  productName: string
  nominal: number
  finalAmount: number
  accountUserId: string
  accountZone: string | null
  contactPhone: string
  paymentMethod: string
  status: string
  createdAt: string
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-500/20 text-yellow-300',
  PAID: 'bg-blue-500/20 text-blue-300',
  PROCESSING: 'bg-indigo-500/20 text-indigo-300',
  SUCCESS: 'bg-green-500/20 text-green-300',
  FAILED: 'bg-red-500/20 text-red-300',
  EXPIRED: 'bg-gray-500/20 text-gray-300',
  REFUNDED: 'bg-orange-500/20 text-orange-300',
}

const formatRupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')
const formatDate = (d: string) => new Date(d).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })

export default function PesananPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [updatingId, setUpdatingId] = useState<number | null>(null)

  async function fetchOrders() {
    setLoading(true)
    const params = new URLSearchParams()
    if (statusFilter !== 'all') params.set('status', statusFilter)
    if (search) params.set('search', search)

    const res = await fetch(`/api/admin/orders?${params.toString()}`)
    const data = await res.json()
    if (data.success) setOrders(data.orders)
    setLoading(false)
  }

  useEffect(() => { fetchOrders() }, [statusFilter, search])

  async function updateStatus(id: number, newStatus: string) {
    if (!confirm(`Ubah status pesanan ini menjadi ${newStatus}?`)) return
    setUpdatingId(id)
    const res = await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: newStatus }),
    })
    const data = await res.json()
    if (data.success) {
      await fetchOrders()
    } else {
      alert(data.error || 'Gagal update status')
    }
    setUpdatingId(null)
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-white">🧾 Daftar Pesanan</h1>

      {/* Filter & Search */}
      <div className="mb-6 flex flex-wrap gap-3">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-white/15 bg-black/30 px-4 py-2 text-white outline-none focus:border-purple-500"
        >
          <option value="all">Semua Status</option>
          <option value="PENDING">Pending</option>
          <option value="PAID">Paid</option>
          <option value="PROCESSING">Processing</option>
          <option value="SUCCESS">Success</option>
          <option value="FAILED">Failed</option>
          <option value="EXPIRED">Expired</option>
          <option value="REFUNDED">Refunded</option>
        </select>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari no. pesanan / user ID / no. HP..."
          className="flex-1 min-w-[250px] rounded-lg border border-white/15 bg-black/30 px-4 py-2 text-white outline-none focus:border-purple-500"
        />

        <button
          onClick={fetchOrders}
          className="rounded-lg bg-purple-600 px-4 py-2 font-bold text-white hover:bg-purple-700"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-white/60">
          Memuat pesanan...
        </div>
      )}

      {/* Empty */}
      {!loading && orders.length === 0 && (
        <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center text-white/60">
          Tidak ada pesanan yang ditemukan.
        </div>
      )}

      {/* Table */}
      {!loading && orders.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-black/20 text-xs uppercase text-white/60">
              <tr>
                <th className="p-3">No. Pesanan</th>
                <th className="p-3">Tanggal</th>
                <th className="p-3">Game / Produk</th>
                <th className="p-3">User ID</th>
                <th className="p-3">Kontak</th>
                <th className="p-3">Pembayaran</th>
                <th className="p-3">Total</th>
                <th className="p-3">Status</th>
                <th className="p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="p-3 font-mono text-xs text-purple-300">{o.orderNumber}</td>
                  <td className="p-3 text-xs text-white/60">{formatDate(o.createdAt)}</td>
                  <td className="p-3">
                    <div className="font-medium text-white">{o.gameName}</div>
                    <div className="text-xs text-white/50">{o.productName}</div>
                  </td>
                  <td className="p-3 text-xs">
                    {o.accountUserId}
                    {o.accountZone && <span className="text-white/40"> ({o.accountZone})</span>}
                  </td>
                  <td className="p-3 text-xs text-white/70">{o.contactPhone || '-'}</td>
                  <td className="p-3 text-xs text-white/70">{o.paymentMethod}</td>
                  <td className="p-3 font-semibold text-green-300">{formatRupiah(o.finalAmount)}</td>
                  <td className="p-3">
                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${STATUS_COLORS[o.status] || ''}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <select
                      value={o.status}
                      onChange={(e) => updateStatus(o.id, e.target.value)}
                      disabled={updatingId === o.id}
                      className="rounded border border-white/15 bg-black/30 px-2 py-1 text-xs text-white disabled:opacity-50"
                    >
                      <option value="PENDING">Pending</option>
                      <option value="PAID">Paid</option>
                      <option value="PROCESSING">Processing</option>
                      <option value="SUCCESS">Success</option>
                      <option value="FAILED">Failed</option>
                      <option value="EXPIRED">Expired</option>
                      <option value="REFUNDED">Refunded</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}