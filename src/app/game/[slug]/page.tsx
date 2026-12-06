import { PrismaClient } from '@prisma/client'
import { notFound } from 'next/navigation'
import OrderClient from './OrderClient'

const prisma = new PrismaClient()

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
    include: {
      products: {
        where: { isActive: true },
        orderBy: { sellingPrice: 'asc' },
      },
    },
  })

  if (!game) notFound()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="rounded-2xl overflow-hidden mb-6 bg-gradient-to-r from-purple-600/20 to-blue-600/20 p-6 border border-purple-500/30">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-4xl">
            🎮
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">{game.name}</h1>
            {game.badge && (
              <span className="inline-block px-3 py-1 rounded-full bg-purple-500/80 text-white text-sm mt-1">
                {game.badge}
              </span>
            )}
          </div>
        </div>
      </div>

      <OrderClient game={JSON.parse(JSON.stringify(game))} />
    </div>
  )
}