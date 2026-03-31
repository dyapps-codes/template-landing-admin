import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@dypai-ai/client-sdk/react'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { signIn, isLoading } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    const { error } = await signIn(email, password)
    if (error) setError(error.message)
    else navigate('/admin')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-zinc-50 to-zinc-100 px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-xl font-semibold">Admin</h1>
          <p className="text-sm text-zinc-500 mt-1">Sign in to manage your leads</p>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2.5">
                {error}
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-zinc-700" htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required
                placeholder="admin@yoursite.com"
                className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:ring-1 focus:ring-zinc-200 transition-all" />
            </div>
            <div>
              <label className="text-sm font-medium text-zinc-700" htmlFor="password">Password</label>
              <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required
                placeholder="••••••••"
                className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:ring-1 focus:ring-zinc-200 transition-all" />
            </div>
            <button type="submit" disabled={isLoading}
              className="w-full rounded-lg bg-zinc-900 text-white py-2.5 text-sm font-medium hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-50 transition-all">
              {isLoading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>

      <p className="mt-8 text-[10px] tracking-widest uppercase text-zinc-300">
        Powered by <a href="https://dypai.ai" target="_blank" rel="noopener" className="hover:text-zinc-400 transition-colors">DYPAI</a>
      </p>
    </div>
  )
}
