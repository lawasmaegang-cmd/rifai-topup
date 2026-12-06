import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

function generateOrderNumber() {
  const now = new Date()
  const date = now.getFullYear().toString() +
    (now.getMonth() + 1).toString().padStart(2, '0') +
    now.getDate().toString().padStart(2, '0')
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let rand = ''
  for (let i = 0; i < 6; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return 'RIFAI-' + date + '-' + rand
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, accountUserId, accountZone, paymentMethod, contactPhone, contactEmail } = body

    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { game: true },
    })

    if (!product || !product.isActive) {
      return NextResponse.json({ success: false, error: 'Produk tidak valid' }, { status: 400 })
    }

    if (product.sellingPrice < 200 || product.sellingPrice > 100000) {
      return NextResponse.json({ success: false, error: 'Harga di luar range yang diizinkan' }, { status: 400 })
    }

    const orderNumber = generateOrderNumber()
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000)

    const order = await prisma.order.create({
      data: {
        orderNumber,
        gameId: product.gameId,
        productId: product.id,
        gameName: product.game.name,
        productName: product.name,
        nominal: product.nominal,
        sellingPrice: product.sellingPrice,
        finalAmount: product.sellingPrice,
        accountUserId,
        accountZone,
        paymentMethod,
        contactPhone,
        contactEmail,
        status: 'PENDING',
        expiresAt,
      },
    })

    return NextResponse.json({
      success: true,
      orderNumber: order.orderNumber,
      finalAmount: order.finalAmount,
      status: order.status,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Gagal membuat order' }, { status: 500 })
  }
}