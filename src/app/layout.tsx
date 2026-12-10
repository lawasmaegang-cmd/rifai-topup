import FloatingWA from '@/components/FloatingWA'
import './globals.css'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'RIFAI Top Up - Top Up Game Termurah & Terpercaya',
  description: 'Top up Free Fire, Mobile Legends, PUBG, Genshin, dll.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#1e1545] text-white">
        
        {/* Navbar dengan Tombol 3 Garis */}
        <Navbar />

        {/* Main Content */}
        <main className="min-h-[calc(100vh-200px)]">{children}</main>

        {/* Footer */}
        <Footer />
          <FloatingWA />
  </body>
    </html>
  )
}