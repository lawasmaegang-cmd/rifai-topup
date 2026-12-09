import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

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
  'domino-island': '/images/games/domino-island.jpg',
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
      className="bg-[#3b2878] hover:bg-[#4c3499] rounded-xl p-3 md:p-4 flex items-center gap-3 md:gap-4 transition-all group border border-purple-700/50 shadow-md"
    >
      {logo ? (
        <img src={logo} alt={game.name} className="w-12 h-12 md:w-14 md:h-14 rounded-lg object-cover shadow-sm bg-black/20 flex-shrink-0" />
      ) : (
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-purple-900 flex items-center justify-center text-2xl shadow-sm flex-shrink-0">🎮</div>
      )}
      <div className="flex-1 min-w-0">
        {/* Font diperkecil di HP (11px) & hapus line-clamp biar tidak kepotong "..." */}
        <h3 className="text-white font-bold text-[11px] md:text-sm leading-tight group-hover:text-purple-200 transition-colors break-words">
          {game.name}
        </h3>
        <p className="text-purple-300 text-[10px] md:text-xs truncate mt-1">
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

      {/* ===== BANNER GAMBAR ===== */}
      <div className="rounded-2xl overflow-hidden mb-8 shadow-2xl border border-purple-500/30">
        <img
          src="/images/banner.png"
          alt="RIFAI Top Up Banner"
          className="w-full max-h-[250px] md:max-h-[450px] object-cover object-center"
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

      {/* ===== TOMBOL CS ===== */}
      <a
        href="https://wa.me/6281376947079?text=Halo%20admin%20RIFAI%20Top%20Up"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white px-4 py-2 md:px-5 md:py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold z-50 transition-transform hover:scale-105 border-2 border-green-400 text-xs md:text-base"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="hidden sm:inline">HUBUNGI CS</span>
      </a>

    </div>
  )
}