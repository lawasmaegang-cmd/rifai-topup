import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const orderNumber = searchParams.get('orderNumber')
  const phone = searchParams.get('phone')

  if (!orderNumber || !phone) {
    return NextResponse.json({ error: 'Nomor pesanan dan nomor HP wajib diisi' }, { status: 400 })
  }

  const order = await prisma.order.findFirst({
    where: {
      orderNumber: orderNumber,
      contactPhone: phone,
    },
  })

  if (!order) {
    return NextResponse.json({ error: 'Pesanan tidak ditemukan. Periksa kembali nomor pesanan dan nomor HP Anda.' }, { status: 404 })
  }

  return NextResponse.json({ success: true, order })
}