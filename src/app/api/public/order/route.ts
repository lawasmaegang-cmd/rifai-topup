import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const orderNumber = searchParams.get('orderNumber')

  if (!orderNumber) {
    return NextResponse.json({ error: 'Nomor pesanan wajib diisi' }, { status: 400 })
  }

  const order = await prisma.order.findFirst({
    where: {
      orderNumber: orderNumber,
    },
  })

  if (!order) {
    return NextResponse.json({ error: 'Pesanan tidak ditemukan. Periksa kembali nomor pesanan Anda.' }, { status: 404 })
  }

  return NextResponse.json({ success: true, order })
}