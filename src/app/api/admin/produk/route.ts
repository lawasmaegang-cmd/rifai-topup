import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { cookies } from 'next/headers'

const prisma = new PrismaClient()

async function checkAdmin() {
  const cookieStore = await cookies()
  const auth = cookieStore.get('admin_auth')
  return auth && auth.value === process.env.ADMIN_PASSWORD
}

export async function GET() {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const games = await prisma.game.findMany({
    include: {
      products: { orderBy: { sellingPrice: 'asc' } }
    },
    orderBy: { name: 'asc' }
  })

  return NextResponse.json({ success: true, games })
}

export async function PATCH(request: NextRequest) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { type, id, data } = await request.json()

  if (type === 'game') {
    await prisma.game.update({
      where: { id: Number(id) },
      data: { isActive: Boolean(data.isActive) }
    })
  } else if (type === 'product') {
    await prisma.product.update({
      where: { id: Number(id) },
      data: {
        ...(data.modalPrice !== undefined && { modalPrice: Number(data.modalPrice) }),
        ...(data.sellingPrice !== undefined && { sellingPrice: Number(data.sellingPrice) }),
        ...(data.isActive !== undefined && { isActive: Boolean(data.isActive) }),
      }
    })
  }

  return NextResponse.json({ success: true })
}