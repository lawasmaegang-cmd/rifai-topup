import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const games = await prisma.game.findMany({
      where: { isActive: true },
      orderBy: { orderCount: 'desc' },
      include: {
        products: {
          where: { isActive: true },
          orderBy: { sellingPrice: 'asc' },
        },
      },
    })
    return NextResponse.json({ success: true, games })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Gagal ambil data' }, { status: 500 })
  }
}