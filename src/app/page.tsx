import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

// 3 game yang masuk kategori POPULER
const POPULAR_SLUGS = ['free-fire', 'free-fire-max', 'mobile-legends']

const GAME_LOGOS: Record<string, string> = {
  'free-fire': '/images/games/free-fire.jpg',
  'free-fire-max': '/images/games/free-fire-max.jpg',
  'mobile-legends': '/images/games/mobile-legends.jpg',
  'pubg-mobile': '/images/games/pubg-mobile.jpg',
  'roblox': '/images/games/roblox.jpg',
  'genshin-impact': '/images/games/genshin-impact.jpg',
  'valorant': '/images/games/valorant.jpg',
  'honor-of-kings': '/images/games/honor-of-kings.jpg',
  'arena-of-valor': '/images/games/arena-of-valor.jpg',
  'call-of-duty-mobile': '/images/games/call-of-duty-mobile.jpg',
  'magic-chess-go-go': '/images/games/magic-chess-go-go.jpg',
  'the-spike-cross': '/images/games/the-spike-cross.jpg',
}

type GameItem = {
  id: string
  slug: string
  name: string
  badge: string | null
  description: string | null
}

function GameCard({ game }: { game: GameItem }) {
  const logo = GAME_LOGOS[game.slug] || null
  return (
    <Link
      href={`/game/${game.slug}`}
      className="bg-[#3b2878] hover:bg-[#4c3499] rounded-xl p-4 flex items-center gap-4 transition-all group border border-purple-700/50 shadow-md"
    >
      {logo ? (
        <img src={logo} alt={game.name} className="w-14 h-14 rounded-lg object-cover shadow-sm bg-black/20" />
      ) : (
        <div className="w-14 h-14 rounded-lg bg-purple-900 flex items-center justify-center text-2xl shadow-sm">🎮</div>
      )}
      <div className="flex-1 min-w-0">
        <h3 className="text-white font-bold text-sm truncate group-hover:text-purple-200 transition-colors">
          {game.name}
        </h3>
        <p className="text-purple-300 text-xs truncate mt-1">
          {game.badge || game.description || 'Top Up Termurah'}
        </p>
      </div>
    </Link>
  )
}

export default async function Home() {
  const allGames = await prisma.game.findMany({
    where: { isActive: true },
    orderBy: { name: 'asc' },
  })

  const popularGames = allGames.filter((g) => POPULAR_SLUGS.includes(g.slug))
  const otherGames = allGames.filter((g) => !POPULAR_SLUGS.includes(g.slug))

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">

      {/* ===== BANNER GAMBAR (BERSIH, TANPA TEKS) ===== */}
      <div className="rounded-2xl overflow-hidden mb-8 shadow-2xl border border-purple-500/30">
        <img
          src="/images/banner.png"
          alt="RIFAI Top Up Banner"
          className="w-full max-h-[250px] md:max-h-[450px] object-center object-cover"
        />
      </div>

      {/* ===== KATEGORI 1: POPULER ===== */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 rounded-2xl p-5 md:p-6 mb-6 shadow-lg border border-purple-600/30">
        <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
          🔥 POPULER SEKARANG!
        </h2>
        <p className="text-purple-100 text-xs md:text-sm mt-1">
          Produk yang paling banyak dicari saat ini.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {popularGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      {/* ===== KATEGORI 2: GAME LAINNYA ===== */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl">🎮</span>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Game Lainnya</h2>
          <p className="text-purple-300 text-xs md:text-sm">Semua pilihan game top-up lainnya.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {otherGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

    </div>
  )
}