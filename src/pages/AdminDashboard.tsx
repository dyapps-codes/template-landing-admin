import { useEffect, useState } from 'react'
import { useAuth } from '@dypai-ai/client-sdk/react'
import { dypai } from '../lib/dypai'

interface Lead {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

export default function AdminDashboard() {
  const { user, signOut } = useAuth()
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    dypai.api.get('get_contacts').then(({ data }) => {
      setLeads(data || [])
      setLoading(false)
    })
  }, [])

  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-white border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-semibold">Admin — Leads</span>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-500">{user?.email}</span>
            <button onClick={signOut}
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {loading ? (
          <p className="text-sm text-zinc-400">Loading...</p>
        ) : leads.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </div>
            <p className="text-zinc-500 font-medium">No leads yet</p>
            <p className="text-sm text-zinc-400 mt-1">Leads from your contact form will appear here.</p>
          </div>
        ) : (
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200">
                  <th className="text-left px-4 py-3 font-medium text-zinc-600">Name</th>
                  <th className="text-left px-4 py-3 font-medium text-zinc-600">Email</th>
                  <th className="text-left px-4 py-3 font-medium text-zinc-600">Message</th>
                  <th className="text-left px-4 py-3 font-medium text-zinc-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-zinc-100 last:border-0 hover:bg-zinc-50/50">
                    <td className="px-4 py-3 font-medium">{lead.name}</td>
                    <td className="px-4 py-3 text-zinc-500">{lead.email}</td>
                    <td className="px-4 py-3 text-zinc-500 max-w-xs truncate">{lead.message}</td>
                    <td className="px-4 py-3 text-zinc-400 text-xs whitespace-nowrap">{new Date(lead.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 inset-x-0 text-center py-3">
        <p className="text-[10px] tracking-widest uppercase text-zinc-300">
          Powered by <a href="https://dypai.ai" target="_blank" rel="noopener" className="hover:text-zinc-400 transition-colors">DYPAI</a>
        </p>
      </div>
    </div>
  )
}
