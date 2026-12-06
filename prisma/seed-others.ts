import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Menambahkan produk game lain...')

  const gamesData = [
    {
      slug: 'mobile-legends',
      currency: 'Diamond',
      products: [
        { nominal: 86, modalPrice: 20000, sellingPrice: 23000, supplierCode: 'ml-86' },
        { nominal: 172, modalPrice: 40000, sellingPrice: 45000, supplierCode: 'ml-172' },
        { nominal: 257, modalPrice: 60000, sellingPrice: 68000, supplierCode: 'ml-257' },
        { nominal: 344, modalPrice: 80000, sellingPrice: 90000, supplierCode: 'ml-344' },
        { nominal: 706, modalPrice: 160000, sellingPrice: 180000, supplierCode: 'ml-706' },
      ]
    },
    {
      slug: 'pubg-mobile',
      currency: 'UC',
      products: [
        { nominal: 60, modalPrice: 12000, sellingPrice: 15000, supplierCode: 'pubg-60' },
        { nominal: 325, modalPrice: 60000, sellingPrice: 68000, supplierCode: 'pubg-325' },
        { nominal: 660, modalPrice: 120000, sellingPrice: 135000, supplierCode: 'pubg-660' },
        { nominal: 1800, modalPrice: 300000, sellingPrice: 330000, supplierCode: 'pubg-1800' },
      ]
    },
    {
      slug: 'roblox',
      currency: 'Robux',
      products: [
        { nominal: 80, modalPrice: 12000, sellingPrice: 15000, supplierCode: 'roblox-80' },
        { nominal: 400, modalPrice: 60000, sellingPrice: 68000, supplierCode: 'roblox-400' },
        { nominal: 800, modalPrice: 120000, sellingPrice: 135000, supplierCode: 'roblox-800' },
        { nominal: 1700, modalPrice: 250000, sellingPrice: 280000, supplierCode: 'roblox-1700' },
      ]
    },
    {
      slug: 'genshin-impact',
      currency: 'Genesis Crystal',
      products: [
        { nominal: 60, modalPrice: 14000, sellingPrice: 16000, supplierCode: 'genshin-60' },
        { nominal: 330, modalPrice: 70000, sellingPrice: 79000, supplierCode: 'genshin-330' },
        { nominal: 1090, modalPrice: 220000, sellingPrice: 249000, supplierCode: 'genshin-1090' },
        { nominal: 2240, modalPrice: 450000, sellingPrice: 499000, supplierCode: 'genshin-2240' },
      ]
    },
    {
      slug: 'valorant',
      currency: 'VP',
      products: [
        { nominal: 125, modalPrice: 12000, sellingPrice: 15000, supplierCode: 'val-125' },
        { nominal: 420, modalPrice: 40000, sellingPrice: 45000, supplierCode: 'val-420' },
        { nominal: 700, modalPrice: 70000, sellingPrice: 80000, supplierCode: 'val-700' },
        { nominal: 1375, modalPrice: 130000, sellingPrice: 150000, supplierCode: 'val-1375' },
        { nominal: 2400, modalPrice: 230000, sellingPrice: 250000, supplierCode: 'val-2400' },
      ]
    }
  ]

  for (const gd of gamesData) {
    const game = await prisma.game.findUnique({ where: { slug: gd.slug } })
    if (game) {
      for (const p of gd.products) {
        await prisma.product.upsert({
          where: { gameId_supplierCode: { gameId: game.id, supplierCode: p.supplierCode } },
          update: {},
          create: {
            gameId: game.id,
            name: p.nominal + ' ' + gd.currency,
            supplierCode: p.supplierCode,
            nominal: p.nominal,
            modalPrice: p.modalPrice,
            sellingPrice: p.sellingPrice,
          },
        })
      }
      console.log('✅ Produk ' + gd.slug + ' ditambahkan')
    } else {
      console.log('⚠️ Game ' + gd.slug + ' tidak ditemukan')
    }
  }
  console.log('🎉 Selesai!')
}

main().catch(e => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())