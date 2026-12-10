import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const results: any = { steps: [] }

    // Step 1: Rename PUBG Mobile
    const pubgGame = await prisma.game.findUnique({ where: { slug: 'pubg-mobile' } })
    if (pubgGame) {
      await prisma.game.update({
        where: { id: pubgGame.id },
        data: { name: 'PUBG Mobile ID' }
      })
      results.steps.push(`✅ Game renamed: "${pubgGame.name}" → "PUBG Mobile ID"`)
    } else {
      results.steps.push('⚠️ Game PUBG tidak ditemukan')
    }

    // Step 2: Update semua produk PUBG jadi "X UC"
    if (pubgGame) {
      const products = await prisma.product.findMany({ where: { gameId: pubgGame.id } })
      results.steps.push(`📦 Ditemukan ${products.length} produk PUBG`)

      let updated = 0
      for (const p of products) {
        const newName = `${p.nominal} UC`
        if (p.name !== newName) {
          await prisma.product.update({
            where: { id: p.id },
            data: { name: newName }
          })
          updated++
        }
      }
      results.steps.push(`✅ ${updated} produk diupdate ke format "X UC"`)

      // Step 3: Tampilkan sample
      const sample = await prisma.product.findMany({
        where: { gameId: pubgGame.id },
        take: 5,
        select: { name: true }
      })
      results.steps.push('🔍 Sample: ' + sample.map(s => s.name).join(', '))
    }

    results.steps.push('\n🎉 SELESAI! Silakan refresh halaman PUBG Mobile ID.')

    return NextResponse.json(results)
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}