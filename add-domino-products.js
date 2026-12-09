const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log('🎮 Mencari game Domino Island...')
  
  const game = await prisma.game.findFirst({
    where: { slug: 'domino-island' }
  })
  
  if (!game) {
    console.error('❌ Game Domino Island tidak ditemukan!')
    process.exit(1)
  }
  
  console.log(`✅ Game ditemukan: ${game.name} (ID: ${game.id})`)
  
  const products = [
    { name: '100 Ribu Chips', nominal: 100000, costPrice: 5000, sellingPrice: 8000, supplierCode: 'DOMINO-100K' },
    { name: '500 Ribu Chips', nominal: 500000, costPrice: 22000, sellingPrice: 35000, supplierCode: 'DOMINO-500K' },
    { name: '1 Juta Chips', nominal: 1000000, costPrice: 40000, sellingPrice: 65000, supplierCode: 'DOMINO-1M' },
    { name: '5 Juta Chips', nominal: 5000000, costPrice: 180000, sellingPrice: 290000, supplierCode: 'DOMINO-5M' },
  ]
  
  console.log('\n📦 Menambahkan produk...')
  
  for (const product of products) {
    const created = await prisma.product.create({
      data: {
        gameId: game.id,
        name: product.name,
        nominal: product.nominal,
        costPrice: product.costPrice,
        sellingPrice: product.sellingPrice,
        supplierCode: product.supplierCode,
        isActive: true,
      }
    })
    console.log(`✅ ${product.name} - Rp ${product.sellingPrice.toLocaleString('id-ID')} (Kode: ${product.supplierCode})`)
  }
  
  console.log('\n🎉 Selesai! 4 produk chip Domino Island berhasil ditambahkan!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })