'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Eye } from 'lucide-react'

const SERVICE_TYPES: Record<string, string> = {
  tender_inflatables: 'Tender Work & Inflatables',
  lsa:                'Life-Saving Appliances (LSA)',
  fire_suppression:   'Portable & Fixed Fire Suppression Systems',
  other:              'Other',
}

const STATUS_LABELS: Record<string, string> = {
  submitted:   'Submitted',
  pending:     'Pending',
  in_progress: 'In Progress',
  completed:   'Completed',
  delivered:   'Delivered',
}

const STATUS_COLORS: Record<string, string> = {
  submitted:   'bg-blue-100 text-blue-800',
  pending:     'bg-amber-100 text-amber-800',
  in_progress: 'bg-purple-100 text-purple-800',
  completed:   'bg-green-100 text-green-800',
  delivered:   'bg-teal-100 text-teal-800',
}

const ALL_STATUSES = ['submitted', 'pending', 'in_progress', 'completed', 'delivered']
const UNRESOLVED   = ['submitted', 'pending', 'in_progress']
const FILTER_TABS  = ['all', ...ALL_STATUSES] as const
type FilterTab = typeof FILTER_TABS[number]

interface ServiceRequest {
  id: string
  created_at: string
  contact_name: string
  contact_email: string | null
  contact_phone: string | null
  vessel_name: string | null
  service_type: string
  status: string
  customer: { id: string; name: string } | null
  vessel: { id: string; name: string } | null
}

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([])
  const [loading, setLoading]   = useState(true)
  const [filter, setFilter]     = useState<FilterTab>('all')
  const [updating, setUpdating] = useState<string | null>(null)

  const fetchRequests = useCallback(async () => {
    setLoading(true)
    const res = await fetch('/api/admin/service-requests')
    if (res.ok) {
      const data = await res.json()
      setRequests(data)
    }
    setLoading(false)
  }, [])

  useEffect(() => { fetchRequests() }, [fetchRequests])

  async function handleStatusChange(id: string, status: string) {
    setUpdating(id)
    await fetch('/api/admin/service-requests', {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ id, status }),
    })
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r))
    setUpdating(null)
  }

  const filtered = filter === 'all'
    ? requests
    : requests.filter(r => r.status === filter)

  const unresolvedCount = requests.filter(r => UNRESOLVED.includes(r.status)).length

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <h1 className="text-2xl font-bold font-display text-gray-900">Service Requests</h1>
        {unresolvedCount > 0 && (
          <span className="inline-flex items-center justify-center bg-brand-red text-white text-xs font-bold rounded-full px-2.5 py-0.5 min-w-[22px]">
            {unresolvedCount}
          </span>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {FILTER_TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === tab
                ? 'bg-brand-navy text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-gray-900'
            }`}
          >
            {tab === 'all' ? 'All' : STATUS_LABELS[tab]}
            {tab === 'all'
              ? ` (${requests.length})`
              : ` (${requests.filter(r => r.status === tab).length})`}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {loading ? (
          <p className="text-sm text-gray-400 p-8 text-center">Loading service requests…</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-gray-400 p-8 text-center">
            {filter === 'all' ? 'No service requests yet.' : `No ${STATUS_LABELS[filter]?.toLowerCase()} requests.`}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[800px]">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Contact</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Vessel</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Service Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(r => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">
                      {new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{r.contact_name}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{r.contact_email ?? '—'}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">
                      {(r.vessel as any)?.name ?? r.vessel_name ?? '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-700 text-xs">{SERVICE_TYPES[r.service_type] ?? r.service_type}</td>
                    <td className="px-4 py-3">
                      <select
                        value={r.status}
                        disabled={updating === r.id}
                        onChange={e => handleStatusChange(r.id, e.target.value)}
                        className={`text-xs font-semibold rounded-full px-2.5 py-1 border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-navy ${STATUS_COLORS[r.status] ?? 'bg-gray-100 text-gray-700'} ${updating === r.id ? 'opacity-60' : ''}`}
                      >
                        {ALL_STATUSES.map(s => (
                          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/service-requests/${r.id}`}
                        className="inline-flex items-center gap-1.5 text-brand-navy hover:text-brand-navy-dark text-sm font-medium"
                      >
                        <Eye size={13} /> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
