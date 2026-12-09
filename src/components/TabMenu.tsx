'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function TabMenu() {
  const pathname = usePathname()

  const tabs = [
    { name: 'Beranda', href: '/', icon: '🏠' },
    { name: 'Cek Pesanan', href: '/cek-pesanan', icon: '📦' },
    { name: 'Cara Order & FAQ', href: '/cara-order', icon: '❓' },
  ]

  return (
    <div className="bg-[#2d1b69]/50 border-b border-purple-700/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex gap-2 py-3 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                    : 'bg-purple-900/30 text-purple-200 hover:bg-purple-800/50 hover:text-white'
                }`}
              >
                <span className="text-base">{tab.icon}</span>
                <span>{tab.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}