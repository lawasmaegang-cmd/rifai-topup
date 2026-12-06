import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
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
    if (!game) {
      return NextResponse.json({ success: false, error: 'Game tidak ditemukan' }, { status: 404 })
    }
    return NextResponse.json({ success: true, game })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Gagal ambil data' }, { status: 500 })
  }
}