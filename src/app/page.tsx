import { PrismaClient } from '@prisma/client'
import Link from 'next/link'
import GameLogo from '@/components/GameLogo'

const prisma = new PrismaClient()

const GAME_LOGOS: Record<string, string> = {
  'free-fire': '/images/games/free-fire.webp',
  'mobile-legends': '/images/games/mobile-legends.jpg',
  'pubg-mobile': '/images/games/pubg-mobile.jpg',
  'roblox': '/images/games/roblox.jpg',
  'genshin-impact': '/images/games/genshin-impact.jpg',
  'valorant': '/images/games/valorant.jpg',
}

export default async function Home() {
  const games = await prisma.game.findMany({
    where: { isActive: true },
    orderBy: { name: 'asc' },
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* BANNER PAKAI GAMBAR */}
      <div className="relative mb-8 overflow-hidden rounded-2xl shadow-2xl">
        <img
          src="/images/banner.png"
          alt="Banner RIFAI Top Up"
          className="h-48 w-full object-cover md:h-64"
        />
        {/* Overlay gelap biar teks terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/85 via-blue-900/75 to-cyan-900/60"></div>
        {/* Isi teks */}
        <div className="absolute inset-0 flex flex-col justify-center p-6 md:p-8">
          <h1 className="text-2xl font-bold text-white drop-shadow-lg md:text-4xl">
            Top Up Game Termurah & Tercepat
          </h1>
          <p className="mt-1 text-white/90 drop-shadow md:text-lg">
            Proses instan, harga bersahabat, layanan 24 jam nonstop.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white backdrop-blur">⚡ Instan</span>
            <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white backdrop-blur">🔒 Aman</span>
            <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium text-white backdrop-blur">💯 Terpercaya</span>
          </div>
        </div>
      </div>

      <h2 className="mb-4 text-2xl font-bold text-white">Pilih Game Favoritmu</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {games.map((game) => {
          const logo = GAME_LOGOS[game.slug] || ''
          return (
            <Link
              key={game.id}
              href={`/game/${game.slug}`}
              className="group rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-purple-500 hover:bg-white/10 hover:shadow-lg hover:shadow-purple-500/20"
            >
              {logo ? (
                <GameLogo src={logo} alt={game.name} size="large" />
              ) : (
                <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-black/30">
                  <span className="text-5xl">🎮</span>
                </div>
              )}
              <h3 className="mt-3 text-center font-bold text-white">{game.name}</h3>
              {game.badge && (
                <p className="mt-1 text-center text-xs font-medium text-purple-400">{game.badge}</p>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}