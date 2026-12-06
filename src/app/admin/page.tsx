import { requireAdmin } from '@/lib/adminAuth'

export default async function AdminDashboard() {
  await requireAdmin()

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-white">Dashboard Admin</h1>
      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <p className="text-lg text-white/80">Selamat datang di Panel Admin RIFAI Top Up! 🎉</p>
        <p className="mt-2 text-sm text-white/50">Sistem login dan layout berhasil dimuat.</p>
      </div>
    </div>
  )
}