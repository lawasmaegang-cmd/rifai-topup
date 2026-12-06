'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    
    const data = await res.json()
    setLoading(false)
    
    if (res.ok) {
      router.push('/admin')
      router.refresh()
    } else {
      setError(data.error || 'Password salah')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0b0b1a]">
      <form onSubmit={handleLogin} className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl">
        <h1 className="mb-6 text-center text-2xl font-bold text-white">🔐 Login Admin</h1>
        
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Masukkan password"
          className="mb-4 w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-white outline-none focus:border-purple-500"
          autoFocus
        />
        
        {error && <p className="mb-4 text-center text-sm text-red-400">{error}</p>}
        
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-purple-600 py-3 font-bold text-white hover:bg-purple-700 disabled:opacity-50"
        >
          {loading ? 'Memproses...' : 'Masuk'}
        </button>
      </form>
    </div>
  )
}