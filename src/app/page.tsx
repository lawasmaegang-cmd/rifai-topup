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
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Top Up Game Termurah & Tercepat</h1>
          <p className="text-white/90 text-lg">Proses instan, harga bersahabat, layanan 24 jam nonstop.</p>
          <div className="mt-4 flex gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-white/20 text-sm font-medium">⚡ Instan</span>
            <span className="px-3 py-1 rounded-full bg-white/20 text-sm font-medium">🔒 Aman</span>
            <span className="px-3 py-1 rounded-full bg-white/20 text-sm font-medium">💯 Terpercaya</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
      </div>

      <h2 className="mb-4 text-2xl font-bold text-white">Pilih Game Favoritmu</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {games.map((game) => {
          const logo = GAME_LOGOS[game.slug] || ''
          return (
            <Link key={game.id} href={`/game/${game.slug}`} className="group rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-purple-500 hover:bg-white/10 hover:shadow-lg hover:shadow-purple-500/20">
              {logo ? (
                <GameLogo src={logo} alt={game.name} size="large" />
              ) : (
                <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-black/30">
                  <span className="text-5xl">🎮</span>
                </div>
              )}
              <h3 className="mt-3 text-center font-bold text-white">{game.name}</h3>
              {game.badge && <p className="mt-1 text-center text-xs font-medium text-purple-400">{game.badge}</p>}
            </Link>
          )
        })}
      </div>
    </div>
  )
}