import Link from 'next/link'

const steps = [
  {
    num: 1,
    icon: '🎮',
    title: 'Pilih Game',
    desc: 'Pilih game yang ingin kamu top-up dari halaman utama.',
  },
  {
    num: 2,
    icon: '👤',
    title: 'Masukkan User ID',
    desc: 'Masukkan User ID dan Zone ID (jika ada) dengan benar. Cek ulang sebelum lanjut!',
  },
  {
    num: 3,
    icon: '💎',
    title: 'Pilih Nominal',
    desc: 'Pilih jumlah diamond/item yang ingin dibeli. Harga sudah termasuk pajak.',
  },
  {
    num: 4,
    icon: '💳',
    title: 'Bayar',
    desc: 'Pilih metode pembayaran (QRIS/DANA/OVO/VA) dan selesaikan pembayaran.',
  },
  {
    num: 5,
    icon: '✅',
    title: 'Selesai',
    desc: 'Diamond/item akan otomatis masuk ke akun game kamu dalam 1-5 menit.',
  },
]

const faqs = [
  {
    q: 'Berapa lama proses top-up?',
    a: 'Rata-rata 1-5 menit setelah pembayaran berhasil. Jika ada kendala, maksimal 1x24 jam.',
  },
  {
    q: 'Apakah aman?',
    a: '100% aman. Kami hanya membutuhkan User ID game, TIDAK PERNAH meminta password akun kamu.',
  },
  {
    q: 'Bagaimana jika pembayaran gagal?',
    a: 'Pesanan akan otomatis hangus (expired) dalam 1 jam. Kamu bisa order ulang kapan saja.',
  },
  {
    q: 'Apakah bisa refund?',
    a: 'Refund hanya diberikan jika terjadi kesalahan dari sistem kami. Pastikan User ID yang kamu masukkan benar.',
  },
  {
    q: 'Metode pembayaran apa saja yang tersedia?',
    a: 'QRIS, DANA, OVO, ShopeePay, GoPay, dan Virtual Account (BCA, BNI, BRI, Mandiri).',
  },
  {
    q: 'Jam operasional?',
    a: 'Layanan kami aktif 24 jam nonstop, termasuk hari libur.',
  },
]

export default function CaraOrderPage() {
  const waNumber = '6281376947079' // GANTI dengan nomor WA kamu (format 62...)
  const waMessage = encodeURIComponent('Halo admin RIFAI Top Up, saya mau tanya tentang top-up game.')
  const waLink = `https://wa.me/${waNumber}?text=${waMessage}`

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">📋 Cara Order</h1>
        <p className="text-white/60 text-lg">Ikuti 5 langkah mudah ini untuk top-up game kamu.</p>
      </div>

      {/* Steps */}
      <div className="mb-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-purple-500/5 p-6 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-xl font-bold text-white">
                  {step.num}
                </div>
                <div>
                  <div className="text-2xl mb-2">{step.icon}</div>
                  <h3 className="text-lg font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-sm text-white/70">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">❓ Pertanyaan Umum (FAQ)</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group rounded-xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition-colors"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between text-white font-medium">
                <span>{faq.q}</span>
                <span className="text-purple-400 group-open:rotate-180 transition-transform text-xl">▾</span>
              </summary>
              <p className="mt-3 text-white/70 text-sm leading-relaxed border-t border-white/10 pt-3">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* CTA WhatsApp */}
      <div className="rounded-2xl bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 p-8 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Masih Bingung? 🤔</h2>
        <p className="text-white/70 mb-6">Chat langsung dengan admin kami via WhatsApp. Fast response!</p>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-green-500 px-8 py-3 font-bold text-white hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Chat WhatsApp Admin
        </a>
      </div>

      {/* Back Link */}
      <div className="text-center mt-8">
        <Link href="/" className="text-purple-400 hover:text-purple-300 font-medium">
          ← Kembali ke Beranda
        </Link>
      </div>
    </div>
  )
}