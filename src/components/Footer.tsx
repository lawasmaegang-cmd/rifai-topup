import Link from 'next/link'

export default function Footer() {
  const waNumber = '6281376947079' // Nomor WA kamu (sesuai banner)
  const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent('Halo admin RIFAI Top Up, saya mau tanya.')}`

  return (
    <footer className="mt-16 border-t border-white/10 bg-black/40 backdrop-blur">
      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white mb-3">
              RIFAI <span className="text-purple-400">Top Up</span>
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Tempat top up game termurah, tercepat, dan terpercaya. Proses instan 24 jam nonstop.
            </p>
          </div>

          {/* Link Cepat */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-white/70 hover:text-purple-400 transition-colors">
                  🏠 Beranda
                </Link>
              </li>
              <li>
                <Link href="/cara-order" className="text-white/70 hover:text-purple-400 transition-colors">
                  📋 Cara Order
                </Link>
              </li>
              <li>
                <Link href="/cek-pesanan" className="text-white/70 hover:text-purple-400 transition-colors">
                  🔍 Cek Pesanan
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Kontak</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span>📱</span>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-400 transition-colors"
                >
                  0813-7694-7079
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>⏰</span>
                <span>24 Jam Nonstop</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🔒</span>
                <span>Aman & Terpercaya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm text-white/50">
          <p>© 2026 RIFAI Top Up. All rights reserved.</p>
          <p className="mt-1 text-xs text-white/40">
            Made with ❤️ for Indonesian Gamers
          </p>
        </div>
      </div>
    </footer>
  )
}