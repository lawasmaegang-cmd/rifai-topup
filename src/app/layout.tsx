import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'RIFAI Top Up - Top Up Game Termurah & Terpercaya',
  description: 'Top up Free Fire, Mobile Legends, PUBG, Genshin, dll.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#1e1545] text-white">
        {/* Navbar Responsif */}
        <nav className="sticky top-0 z-40 bg-[#2d1b69]/90 backdrop-blur-md border-b border-purple-700/50">
          <div className="container mx-auto px-3 md:px-4 h-14 md:h-16 flex items-center justify-between max-w-6xl">
            
            {/* Logo: Di HP cuma "RIFAI", di PC "RIFAI Top Up" */}
            <Link href="/" className="font-bold flex items-center gap-1 md:gap-2">
              <span className="bg-purple-600 px-2 py-1 rounded-lg text-white text-sm md:text-xl">RIFAI</span>
              <span className="text-purple-200 text-xs md:text-xl hidden sm:inline">Top Up</span>
            </Link>
            
            {/* Menu: Di HP lebih kecil & rapat, di PC normal */}
            <div className="flex gap-2 md:gap-4 text-xs md:text-sm">
              <Link href="/cara-order" className="text-purple-200 hover:text-white transition">Cara Order</Link>
              <Link href="/cek-pesanan" className="text-purple-200 hover:text-white transition hidden sm:inline">Cek Pesanan</Link>
              <Link href="/admin" className="text-purple-400 hover:text-white transition font-bold">Admin</Link>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="min-h-[calc(100vh-200px)]">{children}</main>

        {/* Footer */}
        <Footer /></body>
    </html>
  )
}
