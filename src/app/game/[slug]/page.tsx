export const dynamic = 'force-dynamic'
import { PrismaClient } from '@prisma/client'
import { notFound } from 'next/navigation'
import OrderClient from './OrderClient'
import GameLogo from '@/components/GameLogo'

const prisma = new PrismaClient()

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
  'delta-force': '/images/games/delta-force.jpg',
  'blood-strike': '/images/games/blood-strike.jpg',
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const game = await prisma.game.findUnique({ where: { slug } })
  if (!game) return {}
  return { title: 'Top Up ' + game.name + ' - RIFAI Top Up' }
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const game = await prisma.game.findUnique({
    where: { slug, isActive: true },
    include: { products: { where: { isActive: true }, orderBy: { sellingPrice: 'asc' } } },
  })
  if (!game) notFound()
  const logo = GAME_LOGOS[game.slug] || ''

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="rounded-2xl overflow-hidden mb-6 bg-gradient-to-r from-purple-600/20 to-blue-600/20 p-6 border border-purple-500/30">
        <div className="flex items-center gap-4">
          {logo ? (
            <GameLogo src={logo} alt={game.name} size="small" />
          ) : (
            <div className="w-20 h-20 rounded-xl bg-black/30 flex items-center justify-center">
              <span className="text-4xl">🎮</span>
            </div>
          )}
          <div>
            <h1 className="text-3xl font-bold text-white">{game.name}</h1>
            {game.badge && <span className="inline-block px-3 py-1 rounded-full bg-purple-500/80 text-white text-sm mt-1">{game.badge}</span>}
          </div>
        </div>
      </div>
      <OrderClient game={JSON.parse(JSON.stringify(game))} />
    </div>
  )
}