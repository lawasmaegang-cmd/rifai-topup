export default function Footer() {
  return (
    <footer className="bg-[#1a0f3d] border-t border-purple-700/30 mt-12">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        
        {/* Bagian Atas: Info & Kontak */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          
          {/* Tentang */}
          <div>
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <span className="bg-purple-600 px-2 py-1 rounded text-xs">RIFAI</span>
              Top Up
            </h3>
            <p className="text-purple-300 text-sm">
              Top up game termurah, tercepat, dan terpercaya. Proses instan 24 jam.
            </p>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="text-white font-bold mb-3">📞 Kontak</h3>
            <ul className="text-purple-300 text-sm space-y-2">
              <li>📱 081376947079</li>
              <li>✉️ lawasmaegang@gmail.com</li>
            </ul>
          </div>

          {/* Website */}
          <div>
            <h3 className="text-white font-bold mb-3">🌐 Website</h3>
            <ul className="text-purple-300 text-sm space-y-2">
              <li>rifai-topup-lxmt.vercel.app</li>
            </ul>
          </div>
        </div>

        {/* Paling Bawah: Cuma Copyright */}
        <div className="border-t border-purple-700/30 pt-4 text-center">
          <p className="text-purple-400 text-xs">
            © 2026 RIFAI Top Up. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}