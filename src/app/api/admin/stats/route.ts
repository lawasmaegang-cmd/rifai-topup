import { NextResponse } from 'next/server'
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

  const totalOrders = await prisma.order.count()
  
  const revenueData = await prisma.order.aggregate({
    where: { status: 'SUCCESS' },
    _sum: { finalAmount: true },
  })

  const pendingOrders = await prisma.order.count({ where: { status: 'PENDING' } })

  return NextResponse.json({
    success: true,
    stats: {
      totalOrders,
      totalRevenue: revenueData._sum.finalAmount || 0,
      pendingOrders,
    }
  })
}