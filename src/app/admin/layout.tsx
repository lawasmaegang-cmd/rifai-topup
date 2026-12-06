import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Admin Panel - RIFAI Top Up',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const menu = [
    { href: '/admin', label: '📊 Dashboard' },
    { href: '/admin/pesanan', label: '🧾 Pesanan' },
    { href: '/admin/produk', label: '🎮 Game & Produk' },
    { href: '/admin/pengaturan', label: '⚙️ Pengaturan' },
  ]

  return (
    <div className="flex min-h-screen bg-[#0b0b1a]">
      <aside className="w-64 border-r border-white/10 bg-black/40 p-6 relative">
        <h2 className="mb-8 text-xl font-bold text-purple-400">RIFAI Admin</h2>
        <nav className="space-y-2">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-lg px-4 py-2 text-white/80 hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-6 left-6">
          <Link href="/" className="text-sm text-white/50 hover:text-white">← Kembali ke Website</Link>
        </div>
      </aside>

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  )
}