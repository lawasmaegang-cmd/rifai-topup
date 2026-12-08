import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'RIFAI Top Up Ã¢â‚¬â€ Top Up Game Termurah',
  description: 'Top up Free Fire, Mobile Legends, PUBG, Genshin, dll.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20">
        <nav className="sticky top-0 z-40 backdrop-blur-xl bg-black/60 border-b border-white/10">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="font-bold text-xl">
              <span className="text-purple-400">RIFAI</span>
              <span className="text-cyan-400"> Top Up</span>
            </Link>
            <div className="flex gap-4 text-sm">
              <Link href="/cara-order" className="text-white/80 hover:text-white text-sm font-medium">Cara Order</Link><Link href="/cara-order" className="text-white/80 hover:text-white text-sm font-medium">Cara Order</Link><Link href="/cek-pesanan" className="hover:text-purple-400 text-white">Cek Pesanan</Link>
            </div>
          </div>
        </nav>
        <main className="min-h-[calc(100vh-200px)]">{children}</main>
        <footer className="mt-16 border-t border-white/10 bg-black/40 py-8 text-center text-sm text-gray-400">
          Ã‚Â© 2026 RIFAI Top Up. All rights reserved.
        </footer>
      </body>
    </html>
  )
}