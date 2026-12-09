'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

export default function DashboardCharts({ stats, chartData, range }: any) {
  const rangeLabel: Record<string, string> = {
    '7d': '7 Hari Terakhir',
    '30d': '1 Bulan Terakhir',
    '1y': '1 Tahun Terakhir',
    '2y': '2 Tahun Terakhir',
  }

  const periodText = rangeLabel[range] || '7 Hari Terakhir'

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-purple-500/30 bg-purple-900/20 p-5">
          <p className="text-purple-300 text-sm mb-1">Total Pesanan ({periodText})</p>
          <p className="text-3xl font-bold text-white">{stats.totalOrders}</p>
          <p className="text-purple-400 text-xs mt-1">Rata-rata {stats.avgOrders} order/hari</p>
        </div>
        <div className="rounded-xl border border-green-500/30 bg-green-900/20 p-5">
          <p className="text-green-300 text-sm mb-1">Total Pendapatan ({periodText})</p>
          <p className="text-3xl font-bold text-white">Rp {stats.totalRevenue.toLocaleString('id-ID')}</p>
        </div>
        <div className="rounded-xl border border-blue-500/30 bg-blue-900/20 p-5">
          <p className="text-blue-300 text-sm mb-1">Periode</p>
          <p className="text-3xl font-bold text-white">{stats.periodDays}</p>
          <p className="text-blue-400 text-xs mt-1">Hari dalam rentang</p>
        </div>
      </div>

      {/* Grafik Pembelian (Bar Chart) */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-bold text-white mb-4">📊 Grafik Pembelian ({periodText})</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4c1d95" />
              <XAxis dataKey="date" stroke="#a78bfa" tick={{ fontSize: 12 }} />
              <YAxis stroke="#a78bfa" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e1b4b', border: '1px solid #4c1d95', borderRadius: '8px' }}
                formatter={(value: number) => [value, 'Order']}
              />
              <Bar dataKey="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Jumlah Order" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grafik Pendapatan (Line Chart) */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-bold text-white mb-4">💰 Grafik Pendapatan ({periodText})</h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4c1d95" />
              <XAxis dataKey="date" stroke="#a78bfa" tick={{ fontSize: 12 }} />
              <YAxis stroke="#a78bfa" tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e1b4b', border: '1px solid #4c1d95', borderRadius: '8px' }}
                formatter={(value: number) => [`Rp ${value.toLocaleString('id-ID')}`, 'Pendapatan']}
              />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} name="Pendapatan" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}