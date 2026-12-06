import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Memulai seed...')

  const games = [
    { slug: 'free-fire', name: 'Free Fire', logo: '/games/ff.png', badge: 'Populer', supplierCode: 'ff' },
    { slug: 'mobile-legends', name: 'Mobile Legends', logo: '/games/ml.png', badge: 'Populer', supplierCode: 'ml' },
    { slug: 'pubg-mobile', name: 'PUBG Mobile', logo: '/games/pubg.png', badge: 'Populer', supplierCode: 'pubg' },
    { slug: 'roblox', name: 'Roblox', logo: '/games/roblox.png', badge: 'Instan', supplierCode: 'roblox' },
    { slug: 'genshin-impact', name: 'Genshin Impact', logo: '/games/genshin.png', badge: 'Promo', supplierCode: 'genshin' },
    { slug: 'valorant', name: 'Valorant', logo: '/games/valorant.png', badge: 'Populer', supplierCode: 'valorant' },
  ]

  for (const g of games) {
    await prisma.game.upsert({
      where: { slug: g.slug },
      update: g,
      create: g,
    })
  }
  console.log('✅ Game ditambahkan')

  const ff = await prisma.game.findUnique({ where: { slug: 'free-fire' } })
  if (ff) {
    const products = [
      { nominal: 1, modalPrice: 180, sellingPrice: 200, supplierCode: 'ff-1' },
      { nominal: 5, modalPrice: 900, sellingPrice: 1000, supplierCode: 'ff-5' },
      { nominal: 12, modalPrice: 2200, sellingPrice: 2400, supplierCode: 'ff-12' },
      { nominal: 50, modalPrice: 8200, sellingPrice: 9000, supplierCode: 'ff-50' },
      { nominal: 70, modalPrice: 10500, sellingPrice: 11500, supplierCode: 'ff-70' },
      { nominal: 140, modalPrice: 20000, sellingPrice: 22000, supplierCode: 'ff-140' },
      { nominal: 355, modalPrice: 50000, sellingPrice: 55000, supplierCode: 'ff-355' },
      { nominal: 500, modalPrice: 69000, sellingPrice: 76000, supplierCode: 'ff-500' },
      { nominal: 670, modalPrice: 91000, sellingPrice: 100000, supplierCode: 'ff-670' },
    ]
    for (const p of products) {
      await prisma.product.upsert({
        where: { gameId_supplierCode: { gameId: ff.id, supplierCode: p.supplierCode } },
        update: {},
        create: {
          gameId: ff.id,
          name: p.nominal + ' Diamond',
          supplierCode: p.supplierCode,
          nominal: p.nominal,
          modalPrice: p.modalPrice,
          sellingPrice: p.sellingPrice,
        },
      })
    }
    console.log('✅ Produk FF ditambahkan')
  }
  console.log('🎉 Seed selesai!')
}

main().catch(e => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())
