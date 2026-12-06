'use client'

import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, User, Anchor, FileText, MessageSquare } from 'lucide-react'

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

interface ServiceRequest {
  id: string
  created_at: string
  updated_at: string
  contact_name: string
  contact_email: string | null
  contact_phone: string | null
  vessel_name: string | null
  service_type: string
  description: string | null
  status: string
  customer_id: string | null
  vessel_id: string | null
  customer: { id: string; name: string; email: string | null; phone: string | null } | null
  vessel: { id: string; name: string; vessel_type: string | null } | null
}

interface Note {
  id: string
  created_at: string
  note: string
  author: string
}

interface Customer {
  id: string
  name: string
}

interface Vessel {
  id: string
  name: string
  owner_id: string | null
}

const inputClass = 'w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy bg-white'

export default function ServiceRequestDetailPage() {
  const { id } = useParams<{ id: string }>()

  const [request, setRequest]     = useState<ServiceRequest | null>(null)
  const [notes, setNotes]         = useState<Note[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [vessels, setVessels]     = useState<Vessel[]>([])
  const [loading, setLoading]     = useState(true)
  const [notFound, setNotFound]   = useState(false)

  // Status card
  const [statusDraft, setStatusDraft] = useState('')
  const [savingStatus, setSavingStatus] = useState(false)

  // Link customer/vessel
  const [customerDraft, setCustomerDraft] = useState('')
  const [vesselDraft, setVesselDraft]     = useState('')
  const [savingLink, setSavingLink]       = useState(false)

  // Notes
  const [noteDraft, setNoteDraft]       = useState('')
  const [notifyCustomer, setNotifyCustomer] = useState(false)
  const [savingNote, setSavingNote]     = useState(false)
  const [noteError, setNoteError]       = useState<string | null>(null)

  const fetchRequest = useCallback(async () => {
    const res = await fetch(`/api/admin/service-requests?id=${id}`)
    if (res.status === 404) { setNotFound(true); return }
    if (!res.ok) return
    const data: ServiceRequest = await res.json()
    setRequest(data)
    setStatusDraft(data.status)
    setCustomerDraft(data.customer_id ?? '')
    setVesselDraft(data.vessel_id ?? '')
  }, [id])

  const fetchNotes = useCallback(async () => {
    const res = await fetch(`/api/admin/service-requests/notes?request_id=${id}`)
    if (res.ok) setNotes(await res.json())
  }, [id])

  const fetchCustomers = useCallback(async () => {
    const res = await fetch('/api/admin/service-requests') // We'll query supabase directly for lists
    // Actually fetch customers from their own endpoint via service requests list — but we don't have that.
    // Use the supabase client pattern — however for admin pages we prefer the API pattern.
    // We'll use a lightweight approach: fetch from supabase directly on the client.
    // Since we don't have a /api/admin/customers route, we'll use the supabase browser client.
  }, [])

  useEffect(() => {
    // Load from supabase browser client for customers/vessels lists
    async function loadAll() {
      setLoading(true)
      await Promise.all([fetchRequest(), fetchNotes()])

      // Fetch customers + vessels using the browser supabase client
      try {
        const { supabase } = await import('@/lib/supabase/client')
        const [{ data: cs }, { data: vs }] = await Promise.all([
          supabase.from('customers').select('id, name').order('name'),
          supabase.from('vessels').select('id, name, owner_id').order('name'),
        ])
        setCustomers((cs ?? []) as Customer[])
        setVessels((vs ?? []) as Vessel[])
      } catch {
        // non-fatal
      }

      setLoading(false)
    }
    loadAll()
  }, [fetchRequest, fetchNotes])

  // Auto-set notifyCustomer based on whether email exists
  useEffect(() => {
    if (request?.contact_email) setNotifyCustomer(true)
  }, [request?.contact_email])

  // Filtered vessels by selected customer
  const filteredVessels = customerDraft
    ? vessels.filter(v => v.owner_id === customerDraft)
    : vessels

  async function handleSaveStatus() {
    if (!request) return
    setSavingStatus(true)
    const res = await fetch('/api/admin/service-requests', {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ id: request.id, status: statusDraft }),
    })
    if (res.ok) {
      const updated = await res.json()
      setRequest(prev => prev ? { ...prev, status: updated.status } : prev)
    }
    setSavingStatus(false)
  }

  async function handleSaveLink() {
    if (!request) return
    setSavingLink(true)
    const res = await fetch('/api/admin/service-requests', {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        id:          request.id,
        customer_id: customerDraft || null,
        vessel_id:   vesselDraft   || null,
      }),
    })
    if (res.ok) {
      // Refresh full request to get joined customer/vessel names
      await fetchRequest()
    }
    setSavingLink(false)
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault()
    if (!noteDraft.trim()) return
    setSavingNote(true)
    setNoteError(null)

    const res = await fetch('/api/admin/service-requests/notes', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        request_id:      id,
        note:            noteDraft.trim(),
        author:          'Admin',
        notify_customer: notifyCustomer,
      }),
    })

    if (res.ok) {
      setNoteDraft('')
      await fetchNotes()
    } else {
      const data = await res.json()
      setNoteError(data.error ?? 'Failed to save note')
    }
    setSavingNote(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-sm text-gray-400">Loading…</p>
      </div>
    )
  }

  if (notFound || !request) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">Service request not found.</p>
        <Link href="/admin/service-requests" className="text-brand-navy font-medium hover:underline">
          ← Back to list
        </Link>
      </div>
    )
  }

  const statusColor   = STATUS_COLORS[request.status]  ?? 'bg-gray-100 text-gray-700'
  const serviceLabel  = SERVICE_TYPES[request.service_type] ?? request.service_type
  const formattedDate = new Date(request.created_at).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  })

  return (
    <div>
      {/* Back link */}
      <Link
        href="/admin/service-requests"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-5 transition-colors"
      >
        <ArrowLeft size={15} /> Back to Service Requests
      </Link>

      {/* Request header */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-3 mb-1">
          <h1 className="text-2xl font-bold font-display text-gray-900">{serviceLabel}</h1>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor}`}>
            {STATUS_LABELS[request.status] ?? request.status}
          </span>
        </div>
        <p className="text-sm text-gray-500">{formattedDate}</p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: col-span-2 */}
        <div className="lg:col-span-2 space-y-5">

          {/* Contact info card */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <User size={16} className="text-brand-navy" />
              <h2 className="text-sm font-semibold text-gray-900">Contact Information</h2>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div>
                <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Name</dt>
                <dd className="text-gray-900 font-medium">{request.contact_name}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Email</dt>
                <dd className="text-gray-900">{request.contact_email ?? <span className="text-gray-400">—</span>}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Phone</dt>
                <dd className="text-gray-900">{request.contact_phone ?? <span className="text-gray-400">—</span>}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Vessel (submitted)</dt>
                <dd className="text-gray-900">{request.vessel_name ?? <span className="text-gray-400">—</span>}</dd>
              </div>
            </dl>
          </div>

          {/* Description card */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText size={16} className="text-brand-navy" />
              <h2 className="text-sm font-semibold text-gray-900">Description</h2>
            </div>
            {request.description ? (
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{request.description}</p>
            ) : (
              <p className="text-sm text-gray-400 italic">No description provided.</p>
            )}
          </div>

          {/* Link to Customer / Vessel card */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Anchor size={16} className="text-brand-navy" />
              <h2 className="text-sm font-semibold text-gray-900">Link to Customer & Vessel</h2>
            </div>

            {/* Current links */}
            {(request.customer || request.vessel) && (
              <div className="mb-4 p-3 bg-brand-light rounded-lg text-sm">
                {request.customer && (
                  <p className="text-gray-700">
                    <span className="font-medium">Customer:</span> {(request.customer as any).name}
                  </p>
                )}
                {request.vessel && (
                  <p className="text-gray-700 mt-1">
                    <span className="font-medium">Vessel:</span> {(request.vessel as any).name}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Customer</label>
                <select
                  value={customerDraft}
                  onChange={e => {
                    setCustomerDraft(e.target.value)
                    setVesselDraft('')
                  }}
                  className={inputClass}
                >
                  <option value="">— No customer linked —</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Vessel</label>
                <select
                  value={vesselDraft}
                  onChange={e => setVesselDraft(e.target.value)}
                  className={inputClass}
                >
                  <option value="">— No vessel linked —</option>
                  {filteredVessels.map(v => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))}
                </select>
                {customerDraft && filteredVessels.length === 0 && (
                  <p className="text-xs text-gray-400 mt-1">No vessels found for this customer.</p>
                )}
              </div>
              <button
                onClick={handleSaveLink}
                disabled={savingLink}
                className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-60"
              >
                {savingLink ? 'Saving…' : 'Save Links'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: sticky sidebar */}
        <div className="space-y-5 lg:sticky lg:top-6 self-start">

          {/* Status update card */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">Update Status</h2>
            <select
              value={statusDraft}
              onChange={e => setStatusDraft(e.target.value)}
              className={inputClass + ' mb-3'}
            >
              {ALL_STATUSES.map(s => (
                <option key={s} value={s}>{STATUS_LABELS[s]}</option>
              ))}
            </select>
            <button
              onClick={handleSaveStatus}
              disabled={savingStatus || statusDraft === request.status}
              className="w-full bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-60"
            >
              {savingStatus ? 'Saving…' : 'Save Status'}
            </button>
          </div>

          {/* Notes timeline */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare size={16} className="text-brand-navy" />
              <h2 className="text-sm font-semibold text-gray-900">Notes</h2>
              {notes.length > 0 && (
                <span className="ml-auto text-xs text-gray-400">{notes.length}</span>
              )}
            </div>

            {/* Timeline */}
            {notes.length === 0 ? (
              <p className="text-xs text-gray-400 italic mb-4">No notes yet.</p>
            ) : (
              <div className="space-y-3 mb-5">
                {notes.map((n, i) => (
                  <div key={n.id} className="relative pl-4 border-l-2 border-gray-200">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-brand-navy" />
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-gray-700">{n.author}</span>
                      <span className="text-xs text-gray-400">
                        {new Date(n.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        {' '}
                        {new Date(n.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{n.note}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Add note form */}
            <form onSubmit={handleAddNote} className="space-y-3 border-t border-gray-100 pt-4">
              {noteError && (
                <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">{noteError}</p>
              )}
              <textarea
                rows={3}
                value={noteDraft}
                onChange={e => setNoteDraft(e.target.value)}
                placeholder="Add a note…"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy resize-none"
              />
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={notifyCustomer}
                  onChange={e => setNotifyCustomer(e.target.checked)}
                  disabled={!request.contact_email}
                  className="accent-brand-navy w-4 h-4"
                />
                <span className={`text-xs font-medium ${request.contact_email ? 'text-gray-700' : 'text-gray-400'}`}>
                  Notify customer by email
                  {!request.contact_email && ' (no email on file)'}
                </span>
              </label>
              <button
                type="submit"
                disabled={savingNote || !noteDraft.trim()}
                className="w-full bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-60"
              >
                {savingNote ? 'Saving…' : 'Add Note'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
