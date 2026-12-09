import { requireAdmin } from '@/lib/adminAuth'
import { PrismaClient } from '@prisma/client'
import { subDays, subMonths, subYears, format, startOfDay } from 'date-fns'
import DashboardCharts from '@/components/admin/DashboardCharts'

const prisma = new PrismaClient()

type Range = '7d' | '30d' | '1y' | '2y'

export default async function AdminDashboard({ searchParams }: { searchParams: { range?: string } }) {
  await requireAdmin()

  const range: Range = (searchParams.range as Range) || '7d'

  // Hitung tanggal mulai berdasarkan rentang
  const now = new Date()
  let startDate: Date
  let dateFormat: string
  let groupBy: 'day' | 'week' | 'month' = 'day'

  switch (range) {
    case '7d':
      startDate = subDays(now, 7)
      dateFormat = 'dd MMM'
      groupBy = 'day'
      break
    case '30d':
      startDate = subDays(now, 30)
      dateFormat = 'dd MMM'
      groupBy = 'day'
      break
    case '1y':
      startDate = subYears(now, 1)
      dateFormat = 'MMM yyyy'
      groupBy = 'month'
      break
    case '2y':
      startDate = subYears(now, 2)
      dateFormat = 'MMM yyyy'
      groupBy = 'month'
      break
    default:
      startDate = subDays(now, 7)
      dateFormat = 'dd MMM'
  }

  const orders = await prisma.order.findMany({
    where: {
      createdAt: { gte: startDate },
      status: { notIn: ['FAILED', 'EXPIRED'] }
    },
    orderBy: { createdAt: 'asc' }
  })

  // Bangun kerangka waktu kosong
  const chartMap: Record<string, { date: string, orders: number, revenue: number }> = {}
  
  if (groupBy === 'day') {
    for (let i = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)); i >= 0; i--) {
      const d = subDays(startOfDay(now), i)
      const key = format(d, dateFormat)
      chartMap[key] = { date: key, orders: 0, revenue: 0 }
    }
  } else {
    // Group by month
    const monthsDiff = (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth())
    for (let i = monthsDiff; i >= 0; i--) {
      const d = subMonths(now, i)
      const key = format(d, dateFormat)
      if (!chartMap[key]) {
        chartMap[key] = { date: key, orders: 0, revenue: 0 }
      }
    }
  }

  // Isi data dari database
  orders.forEach(order => {
    const key = format(new Date(order.createdAt), dateFormat)
    if (chartMap[key]) {
      chartMap[key].orders += 1
      chartMap[key].revenue += order.finalAmount
    }
  })

  const chartData = Object.values(chartMap)
  
  // Statistik
  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, order) => sum + order.finalAmount, 0)
  const periodDays = Math.ceil((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
  const avgOrders = periodDays > 0 ? Math.round(totalOrders / periodDays) : 0

  const stats = { totalOrders, totalRevenue, avgOrders, periodDays }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard Admin</h1>
          <p className="text-purple-300">Pantau performa penjualan RIFAI Top Up.</p>
        </div>

        {/* Filter Rentang Waktu */}
        <div className="flex gap-2 flex-wrap">
          {[
            { key: '7d', label: '7 Hari' },
            { key: '30d', label: '1 Bulan' },
            { key: '1y', label: '1 Tahun' },
            { key: '2y', label: '2 Tahun' },
          ].map((r) => (
            <a
              key={r.key}
              href={`/admin?range=${r.key}`}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                range === r.key
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : 'bg-purple-900/30 text-purple-200 hover:bg-purple-800/50 hover:text-white border border-purple-700/30'
              }`}
            >
              {r.label}
            </a>
          ))}
        </div>
      </div>
      
      <DashboardCharts stats={stats} chartData={chartData} range={range} />
    </div>
  )
}