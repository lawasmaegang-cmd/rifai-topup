'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID')

const NEED_ZONE_ID = [
  'mobile-legends',
  'genshin-impact',
  'honor-of-kings',
  'arena-of-valor',
  'magic-chess-go-go',
]

export default function OrderClient({ game }: { game: any }) {
  const router = useRouter()
  const [userId, setUserId] = useState('')
  const [zoneId, setZoneId] = useState('')
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [payment, setPayment] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const requireZone = NEED_ZONE_ID.includes(game.slug)
  const isRoblox = game.slug === 'roblox'

  const paymentMethods = [
    { id: 'qris', name: 'QRIS', fee: 0 },
    { id: 'dana', name: 'DANA', fee: 0 },
    { id: 'ovo', name: 'OVO', fee: 0 },
    { id: 'gopay', name: 'GoPay', fee: 0 },
    { id: 'shopeepay', name: 'ShopeePay', fee: 0 },
    { id: 'bca', name: 'BCA VA', fee: 1500 },
    { id: 'bri', name: 'BRI VA', fee: 1500 },
    { id: 'mandiri', name: 'Mandiri VA', fee: 1500 },
  ]

  // Grouping produk berdasarkan kategori
  const hasCategory = game.products.some((p: any) => p.category)
  const groupedProducts: Record<string, any[]> = {}
  if (hasCategory) {
    game.products.forEach((p: any) => {
      const cat = p.category || 'Lainnya'
      if (!groupedProducts[cat]) groupedProducts[cat] = []
      groupedProducts[cat].push(p)
    })
  }

  async function beli() {
    if (!userId || !selectedProduct || !payment || !phone) {
      alert('Lengkapi semua data wajib!')
      return
    }
    if (requireZone && !zoneId) {
      alert('Zone ID wajib diisi untuk game ini!')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProduct.id,
          accountUserId: userId,
          accountZone: requireZone ? zoneId : '',
          contactPhone: phone,
          contactEmail: email,
        }),
      })
      const data = await res.json()
      if (data.success) {
        alert('✅ Order berhasil!\n\nNomor: ' + data.orderNumber + '\nTotal: ' + rupiah(data.finalAmount))
        router.push('/cek-pesanan')
      } else {
        alert('❌ ' + data.error)
      }
    } catch (err) {
      alert('Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Step 1: Data Akun */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/10">
        <h2 className="text-xl font-bold mb-4 text-purple-400">① Masukkan Data Akun</h2>
        <input
          placeholder={isRoblox ? 'Username Roblox' : 'User ID'}
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:border-purple-400 outline-none text-white mb-3"
        />
        {requireZone && (
          <input
            placeholder="Zone ID / Server ID"
            value={zoneId}
            onChange={(e) => setZoneId(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:border-purple-400 outline-none text-white"
          />
        )}
      </div>

      {/* Step 2: Pilih Nominal */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/10">
        <h2 className="text-xl font-bold mb-4 text-purple-400">② Pilih Nominal</h2>
        
        {hasCategory ? (
          // TAMPILAN BERKATEGORI (The Spike Cross, dll)
          <div className="space-y-6">
            {Object.entries(groupedProducts).map(([category, products]) => (
              <div key={category}>
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <span className="w-1 h-5 bg-purple-500 rounded-full"></span>
                  {category}
                  <span className="text-xs text-gray-400 font-normal">({products.length} produk)</span>
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {products.map((p: any) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedProduct(p)}
                      className={`p-4 rounded-xl border text-left transition ${
                        selectedProduct?.id === p.id
                          ? 'border-purple-400 bg-purple-500/20 shadow-lg shadow-purple-500/30'
                          : 'border-white/10 bg-black/30 hover:border-purple-400/50'
                      }`}
                    >
                      <div className="text-xs text-gray-400">💎 {p.name}</div>
                      <div className="font-bold text-cyan-400">{rupiah(p.sellingPrice)}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          // TAMPILAN BIASA (ML, FF, PUBG, Valorant, dll)
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {game.products.map((p: any) => (
              <button
                key={p.id}
                onClick={() => setSelectedProduct(p)}
                className={`p-4 rounded-xl border text-left transition ${
                  selectedProduct?.id === p.id
                    ? 'border-purple-400 bg-purple-500/20 shadow-lg shadow-purple-500/30'
                    : 'border-white/10 bg-black/30 hover:border-purple-400/50'
                }`}
              >
                <div className="text-xs text-gray-400">💎 {p.name}</div>
                <div className="font-bold text-cyan-400">{rupiah(p.sellingPrice)}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Step 3: Metode Pembayaran */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/10">
        <h2 className="text-xl font-bold mb-4 text-purple-400">③ Metode Pembayaran</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {paymentMethods.map((m) => (
            <button
              key={m.id}
              onClick={() => setPayment(m.id)}
              className={`p-3 rounded-lg border text-sm ${
                payment === m.id
                  ? 'border-cyan-400 bg-cyan-500/20'
                  : 'border-white/10 bg-black/30 hover:border-cyan-400/50'
              }`}
            >
              <div className="font-semibold text-white">{m.name}</div>
              <div className="text-xs text-gray-400">{m.fee ? '+Rp' + m.fee.toLocaleString('id-ID') : 'No fee'}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Step 4: Kontak & Konfirmasi */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/10">
        <h2 className="text-xl font-bold mb-4 text-purple-400">④ Kontak & Konfirmasi</h2>
        
        <input
          placeholder="Nomor WhatsApp (08xxx) *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:border-purple-400 outline-none text-white mb-3"
        />
        
        <input
          type="email"
          placeholder="Email (untuk bukti transaksi - opsional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 focus:border-purple-400 outline-none text-white mb-6"
        />

        {/* Ringkasan Pesanan */}
        {selectedProduct && (
          <div className="bg-black/40 rounded-lg p-4 mb-4">
            {userId && (
              <div className="flex justify-between mb-2 pb-2 border-b border-white/10">
                <span className="text-gray-400">
                  {isRoblox ? 'Username' : 'User ID'}{requireZone ? ' & Zone ID' : ''}
                </span>
                <span className="text-white font-semibold text-right break-all">
                  {userId}{requireZone && zoneId ? ` (${zoneId})` : ''}
                </span>
              </div>
            )}

            <div className="flex justify-between mb-2">
              <span className="text-gray-400">Produk</span>
              <span className="text-white font-semibold">{selectedProduct.name}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">Harga</span>
              <span className="text-white">{rupiah(selectedProduct.sellingPrice)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10">
              <span className="text-gray-400">Total</span>
              <span className="text-cyan-400 font-bold text-lg">{rupiah(selectedProduct.sellingPrice)}</span>
            </div>
          </div>
        )}

        <button
          onClick={beli}
          disabled={loading}
          className="w-full py-4 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 font-bold text-white disabled:opacity-50 transition"
        >
          {loading ? 'Memproses...' : '🛒 Beli Sekarang'}
        </button>
      </div>
    </div>
  )
}