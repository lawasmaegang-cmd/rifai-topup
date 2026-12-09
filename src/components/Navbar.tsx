'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { name: 'Beranda', href: '/', icon: '🏠' },
    { name: 'Cek Pesanan', href: '/cek-pesanan', icon: '📦' },
    { name: 'Cara Order & FAQ', href: '/cara-order', icon: '❓' },
  ]

  return (
    <nav className="sticky top-0 z-40 bg-[#2d1b69]/90 backdrop-blur-md border-b border-purple-700/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
        
        {/* Logo di Kiri */}
        <Link href="/" className="font-bold flex items-center gap-2 flex-shrink-0">
          <span className="bg-purple-600 px-2 py-1 rounded-lg text-white text-sm md:text-xl">RIFAI</span>
          <span className="text-purple-200 text-sm md:text-xl">Top Up</span>
        </Link>

        {/* Container Menu (Relative supaya dropdown posisinya pas di bawah tombol) */}
        <div className="relative">
          
          {/* Tombol Garis 3 (Hamburger) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white p-2 hover:bg-purple-700/50 rounded-lg transition focus:outline-none"
            aria-label="Menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Dropdown Menu (Muncul Mengambang di Bawah Tombol) */}
          {isOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-[#2d1b69] border border-purple-700/50 rounded-xl shadow-2xl overflow-hidden z-50">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-purple-200 hover:bg-purple-700/50 hover:text-white transition flex items-center gap-3 text-sm font-medium border-b border-purple-700/30 last:border-b-0"
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}