import { PrismaClient } from '@prisma/client'
import Link from 'next/link'

const prisma = new PrismaClient()

export default async function HomePage() {
  const games = await prisma.game.findMany({
    where: { isActive: true },
    orderBy: { orderCount: 'desc' },
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="rounded-2xl overflow-hidden mb-8 bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-center shadow-lg shadow-purple-500/30">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
          🎮 Top Up Game Termurah
        </h1>
        <p className="text-lg text-white/90">Proses instan, harga bersahabat, 24 jam nonstop</p>
      </div>

      <h2 className="text-2xl font-bold mb-4 text-purple-400">🔥 Game Tersedia</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {games.map((game) => (
          <Link
            key={game.id}
            href={`/game/${game.slug}`}
            className="group block rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:border-purple-400/50 hover:scale-105 transition-all duration-300"
          >
            <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-5xl">
              🎮
            </div>
            <div className="p-3">
              <h3 className="font-semibold text-sm truncate text-white">{game.name}</h3>
              {game.badge && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/80 text-white mt-1 inline-block">
                  {game.badge}
                </span>
              )}
              <p className="text-xs text-gray-400 mt-1">{game.orderCount} orders</p>
            </div>
          </Link>
        ))}
      </div>

      {games.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          Belum ada game tersedia.
        </div>
      )}
    </div>
  )
}