import Image from 'next/image'
import Link from 'next/link'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const GAME_LOGOS: Record<string, string> = {
  'free-fire': '/images/games/free-fire.jpg',
  'mobile-legends': '/images/games/mobile-legends.jpg',
  'pubg-mobile': '/images/games/pubg-mobile.jpg',
  'roblox': '/images/games/roblox.jpg',
  'genshin-impact': '/images/games/genshin-impact.jpg',
  'valorant': '/images/games/valorant.jpg',
  'honor-of-kings': '/images/games/honor-of-kings.jpg',
  'magic-chess-go-go': '/images/games/magic-chess-go-go.jpg',
  'free-fire-max': '/images/games/free-fire-max.jpg',
  'arena-of-valor': '/images/games/arena-of-valor.jpg',
  'call-of-duty-mobile': '/images/games/call-of-duty-mobile.jpg',
  'the-spike-cross': '/images/games/the-spike-cross.jpg',
  'domino-island': '/images/games/domino-island.jpg',
}

export default async function Home() {
  const allGames = await prisma.game.findMany({
    where: { isActive: true },
    orderBy: { name: 'asc' },
    include: { products: true }
  })

  return (
    <div className="min-h-screen">
      
      {/* 1. RUNNING TEXT (TICKER) */}
      <div className="bg-purple-900/80 border-b border-purple-700/30 py-2 overflow-hidden relative">
        <div className="animate-marquee whitespace-nowrap flex gap-12 text-sm text-purple-100 font-medium w-max">
          <span>🔥 Promo Spesial: Cashback 10% untuk pembayaran via QRIS!</span>
          <span>⚡ Proses Otomatis 24 Jam Nonstop!</span>
          <span>🎮 Game Terbaru: Domino Island sudah tersedia!</span>
          <span>🛡️ 100% Aman & Terpercaya - Garansi Uang Kembali!</span>
          {/* Duplikat untuk loop mulus */}
          <span>🔥 Promo Spesial: Cashback 10% untuk pembayaran via QRIS!</span>
          <span>⚡ Proses Otomatis 24 Jam Nonstop!</span>
          <span>🎮 Game Terbaru: Domino Island sudah tersedia!</span>
          <span>🛡️ 100% Aman & Terpercaya - Garansi Uang Kembali!</span>
        </div>
      </div>

      {/* HERO BANNER */}
      <div className="relative w-full h-[200px] md:h-[400px] overflow-hidden">
        <Image 
          src="/images/banner.png" 
          alt="RIFAI Top Up Banner" 
          fill 
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e1545] to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 pt-8 md:pt-12 max-w-6xl">
        
        {/* 2. SECTION: KENAPA PILIH KAMI? (Horizontal di HP) */}
        <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8 md:mb-12">
          <div className="bg-white/5 backdrop-blur-md border border-purple-500/30 rounded-xl p-2 md:p-5 flex flex-col items-center text-center hover:bg-white/10 transition">
            <div className="text-2xl md:text-4xl mb-1 md:mb-2">⚡</div>
            <h3 className="font-bold text-white text-xs md:text-lg">Proses Instan</h3>
            <p className="text-purple-300 text-[10px] md:text-sm hidden md:block">Otomatis 1-5 menit 24 jam!</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md border border-purple-500/30 rounded-xl p-2 md:p-5 flex flex-col items-center text-center hover:bg-white/10 transition">
            <div className="text-2xl md:text-4xl mb-1 md:mb-2">💰</div>
            <h3 className="font-bold text-white text-xs md:text-lg">Harga Termurah</h3>
            <p className="text-purple-300 text-[10px] md:text-sm hidden md:block">Garansi harga paling bersaing.</p>
          </div>
          <div className="bg-white/5 backdrop-blur-md border border-purple-500/30 rounded-xl p-2 md:p-5 flex flex-col items-center text-center hover:bg-white/10 transition">
            <div className="text-2xl md:text-4xl mb-1 md:mb-2">🔒</div>
            <h3 className="font-bold text-white text-xs md:text-lg">100% Aman</h3>
            <p className="text-purple-300 text-[10px] md:text-sm hidden md:block">Transaksi terenkripsi & resmi.</p>
          </div>
        </div>

        {/* JUDUL GAME */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
            <span className="bg-purple-600 w-2 h-8 rounded-full"></span>
            Pilih Game Favoritmu
          </h2>
        </div>

        {/* 3. GRID GAME DENGAN EFEK HOVER GLOW */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {allGames.map((game) => (
            <Link 
              href={`/game/${game.slug}`} 
              key={game.id}
              className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-purple-500 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image 
                  src={GAME_LOGOS[game.slug] || '/images/games/default.jpg'} 
                  alt={game.name} 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {game.badge && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg">
                    {game.badge}
                  </div>
                )}
              </div>
              <div className="p-3 text-center bg-[#1e1545]/80 backdrop-blur-sm">
                <h3 className="text-white font-semibold text-sm truncate group-hover:text-purple-300 transition-colors">
                  {game.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}