'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function PromoPage() {
  const [copied, setCopied] = useState<string>('')

  const promos = [
    {
      code: 'NEWUSER10',
      title: 'Diskon 10% Member Baru',
      desc: 'Khusus pengguna baru RIFAI Top Up. Berlaku untuk semua game!',
      min: 'Min. belanja Rp 50.000',
      valid: 'Berlaku s/d 31 Desember 2026',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      code: 'QRISHEMAT',
      title: 'Cashback Rp 5.000 via QRIS',
      desc: 'Dapatkan cashback langsung ke saldo DANA/OVO/Gopay kamu.',
      min: 'Min. belanja Rp 25.000',
      valid: 'Berlaku s/d 31 Desember 2026',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      code: 'DANACASH',
      title: 'Cashback Rp 3.000 via DANA',
      desc: 'Bayar pakai DANA dan dapatkan cashback instan.',
      min: 'Min. belanja Rp 20.000',
      valid: 'Berlaku s/d 31 Desember 2026',
      color: 'from-blue-600 to-blue-800'
    },
  ]

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopied(code)
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">🎉 Promo & Voucher</h1>
        <p className="text-purple-300">Klaim diskon dan cashback spesial untuk top up kamu!</p>
      </div>

      <div className="bg-purple-900/30 border border-purple-700/30 rounded-xl p-4 mb-8 flex items-start gap-3">
        <span className="text-2xl">💡</span>
        <p className="text-purple-200 text-sm">
          <strong>Cara Klaim:</strong> Salin kode promo di bawah ini, lalu kirimkan ke CS kami via WhatsApp untuk diklaim secara manual.
        </p>
      </div>

      <div className="space-y-4">
        {promos.map((promo, i) => (
          <div key={i} className="bg-white/5 border border-purple-700/30 rounded-2xl overflow-hidden hover:border-purple-500/50 transition">
            <div className={`bg-gradient-to-r ${promo.color} px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3`}>
              <h3 className="text-white font-bold text-lg text-center sm:text-left">{promo.title}</h3>
              <button
                onClick={() => handleCopy(promo.code)}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg font-mono font-bold text-sm transition flex items-center gap-2 whitespace-nowrap"
              >
                {copied === promo.code ? (
                  <>✅ Disalin!</>
                ) : (
                  <>📋 {promo.code}</>
                )}
              </button>
            </div>
            <div className="p-6">
              <p className="text-purple-200 mb-4">{promo.desc}</p>
              <div className="flex flex-col sm:flex-row gap-4 text-sm">
                <div className="flex items-center gap-2 text-purple-300">
                  <span>💰</span> {promo.min}
                </div>
                <div className="flex items-center gap-2 text-purple-300">
                  <span>📅</span> {promo.valid}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link 
          href="/"
          className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-purple-600/30 transition"
        >
          🛒 Mulai Belanja Sekarang
        </Link>
      </div>
    </div>
  )
}