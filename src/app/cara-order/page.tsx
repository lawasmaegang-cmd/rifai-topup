'use client'
import { useState } from 'react'

export default function CaraOrderPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const steps = [
    { num: '1', icon: '🎮', title: 'Pilih Game', desc: 'Buka halaman beranda, pilih game yang ingin kamu top up (Free Fire, Mobile Legends, dll).' },
    { num: '2', icon: '💎', title: 'Pilih Nominal', desc: 'Pilih nominal diamond/chip yang kamu inginkan. Harga sudah termasuk semua biaya.' },
    { num: '3', icon: '👤', title: 'Isi Data Akun', desc: 'Masukkan User ID (dan Zone ID jika game memilikinya). Pastikan data benar agar diamond masuk ke akun yang tepat.' },
    { num: '4', icon: '💳', title: 'Pilih Pembayaran', desc: 'Pilih metode pembayaran favoritmu: QRIS, DANA, OVO, GoPay, ShopeePay, atau Virtual Account.' },
    { num: '5', icon: '✅', title: 'Bayar & Selesai!', desc: 'Lakukan pembayaran sesuai instruksi. Diamond akan otomatis masuk ke akunmu dalam 1-5 menit!' },
  ]

  const faqs = [
    { q: 'Apa itu RIFAI Top Up?', a: 'RIFAI Top Up adalah layanan top up game online terpercaya yang menyediakan berbagai game populer seperti Free Fire, Mobile Legends, PUBG, Genshin Impact, Roblox, Valorant, dan masih banyak lagi dengan harga termurah dan proses instan.' },
    { q: 'Berapa lama proses top up?', a: 'Proses top up biasanya INSTAN (1-5 menit) setelah pembayaran terkonfirmasi. Pada jam sibuk (malam hari/akhir pekan), mungkin butuh waktu hingga 15 menit.' },
    { q: 'Metode pembayaran apa saja yang tersedia?', a: 'Kami menerima QRIS (semua bank & e-wallet), DANA, OVO, GoPay, ShopeePay, BCA Virtual Account, BRI Virtual Account, dan Mandiri Virtual Account. Semua metode diproses otomatis 24 jam.' },
    { q: 'Apakah aman top up di RIFAI Top Up?', a: '100% AMAN! Kami adalah reseller resmi dan menggunakan sistem pembayaran yang terenkripsi. Data akun kamu hanya digunakan untuk proses top up dan tidak disalahgunakan. Kami juga tidak meminta password akun game kamu.' },
    { q: 'Bagaimana jika pesanan gagal atau diamond tidak masuk?', a: 'Jika pembayaran berhasil tapi diamond tidak masuk dalam 1x24 jam, segera hubungi CS kami via WhatsApp dengan menyertakan nomor pesanan. Kami akan proses refund atau kirim ulang sesuai kebijakan.' },
    { q: 'Apakah ada garansi?', a: 'YA! Kami memberikan garansi 100% uang kembali jika pesanan gagal diproses oleh sistem. Tidak ada biaya tersembunyi.' },
    { q: 'Kenapa harga di sini lebih murah dari yang lain?', a: 'Kami bekerja sama langsung dengan supplier resmi sehingga bisa menawarkan harga lebih kompetitif. Kami juga sering mengadakan promo dan diskon untuk pelanggan setia.' },
    { q: 'Bagaimana cara cek status pesanan?', a: 'Klik menu "Cek Pesanan" di pojok kanan atas, masukkan nomor pesanan yang kamu dapatkan saat order, dan status pesanan akan langsung muncul.' },
    { q: 'Apakah bisa top up untuk akun orang lain?', a: 'BISA! Kamu hanya perlu tahu User ID dan Zone ID (jika ada) dari akun yang ingin di-top up. Tidak perlu login ke akun tersebut. Cocok untuk hadiah ke teman/pacar!' },
    { q: 'Jam berapa saja bisa order?', a: 'Layanan kami ONLINE 24 JAM! Kamu bisa order kapan saja, termasuk hari libur, tengah malam, dan saat sedang traveling.' },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">📖 Cara Order & FAQ</h1>
        <p className="text-purple-300">Panduan lengkap top up di RIFAI Top Up</p>
      </div>

      {/* Cara Order */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <span className="bg-purple-600 px-3 py-1 rounded-lg text-sm">STEPS</span>
          Cara Order
        </h2>
        <div className="space-y-4">
          {steps.map((step) => (
            <div key={step.num} className="bg-white/5 border border-purple-700/30 rounded-xl p-5 flex items-start gap-4 hover:bg-white/10 transition">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-2xl">
                {step.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-purple-600/50 text-purple-200 text-xs font-bold px-2 py-0.5 rounded">STEP {step.num}</span>
                  <h3 className="text-white font-bold">{step.title}</h3>
                </div>
                <p className="text-purple-300 text-sm">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <span className="bg-purple-600 px-3 py-1 rounded-lg text-sm">FAQ</span>
          Pertanyaan Umum
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white/5 border border-purple-700/30 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-5 py-4 text-left flex items-center justify-between hover:bg-white/5 transition"
              >
                <span className="text-white font-medium pr-4">{faq.q}</span>
                <span className={`text-purple-400 text-2xl font-bold transition-transform flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 pt-2 border-t border-purple-700/20">
                  <p className="text-purple-300 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA CS */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 rounded-2xl p-6 text-center border border-purple-600/30">
        <h3 className="text-xl font-bold text-white mb-2">Masih Ada Pertanyaan?</h3>
        <p className="text-purple-200 text-sm mb-4">Tim CS kami siap membantu kamu 24 jam!</p>
        <a
          href="https://wa.me/6281376947079?text=Halo%20admin%20RIFAI%20Top%20Up,%20saya%20mau%20tanya..."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-bold transition"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Chat CS via WhatsApp
        </a>
      </div>
    </div>
  )
}