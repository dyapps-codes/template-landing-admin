import { useState, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { dypai } from '../lib/dypai'

export default function Landing() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error: apiError } = await dypai.api.post('submit_contact', { name, email, message })
    setLoading(false)
    if (apiError) setError('Something went wrong. Please try again.')
    else setSent(true)
  }

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-5xl mx-auto">
        <span className="text-lg font-semibold">YourBrand</span>
        <div className="flex items-center gap-6 text-sm">
          <a href="#features" className="text-zinc-500 hover:text-zinc-900 transition-colors">Features</a>
          <a href="#contact" className="text-zinc-500 hover:text-zinc-900 transition-colors">Contact</a>
          <Link to="/admin/login" className="text-zinc-400 hover:text-zinc-600 text-xs transition-colors">Admin</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
          Your headline goes here
        </h1>
        <p className="text-lg text-zinc-500 mt-4 max-w-xl mx-auto">
          A short description of what you do. Replace this with your value proposition.
        </p>
        <a href="#contact"
          className="inline-block mt-8 px-6 py-3 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 active:scale-[0.98] transition-all">
          Get in touch
        </a>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Fast', desc: 'Built for speed. Everything loads instantly.' },
            { title: 'Simple', desc: 'No complexity. Just what you need.' },
            { title: 'Reliable', desc: 'Always available when you need it.' },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-xl border border-zinc-200 bg-white">
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-zinc-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact form */}
      <section id="contact" className="max-w-lg mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold text-center mb-8">Get in touch</h2>
        {sent ? (
          <div className="text-center p-8 rounded-2xl bg-emerald-50 border border-emerald-200">
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-emerald-700 font-medium">Thanks! We'll be in touch.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2.5">
                  {error}
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-zinc-700" htmlFor="name">Name</label>
                <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} required
                  placeholder="John Doe"
                  className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:ring-1 focus:ring-zinc-200 transition-all" />
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-700" htmlFor="email">Email</label>
                <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  placeholder="you@example.com"
                  className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:ring-1 focus:ring-zinc-200 transition-all" />
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-700" htmlFor="message">Message</label>
                <textarea id="message" value={message} onChange={e => setMessage(e.target.value)} rows={4} required
                  placeholder="Tell us about your project..."
                  className="mt-1.5 block w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3 py-2.5 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:ring-1 focus:ring-zinc-200 transition-all resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="w-full rounded-lg bg-zinc-900 text-white py-2.5 text-sm font-medium hover:bg-zinc-800 active:scale-[0.98] disabled:opacity-50 transition-all">
                {loading ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-8 text-center">
        <p className="text-[10px] tracking-widest uppercase text-zinc-300">
          Powered by <a href="https://dypai.ai" target="_blank" rel="noopener" className="hover:text-zinc-400 transition-colors">DYPAI</a>
        </p>
      </footer>
    </div>
  )
}
