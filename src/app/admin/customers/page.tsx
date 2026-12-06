'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { Plus, Pencil, Trash2, X, Check, ChevronRight, ClipboardList } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

interface Customer {
  id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  notes: string | null
  created_at: string
}

interface ServiceRequest {
  id: string
  created_at: string
  service_type: string
  status: string
  vessel_name: string | null
  description: string | null
  vessel: { id: string; name: string } | null
}

const SERVICE_TYPE_LABELS: Record<string, string> = {
  tender_inflatables: 'Tender Work & Inflatables',
  lsa:                'Life-Saving Appliances (LSA)',
  fire_suppression:   'Portable & Fixed Fire Suppression Systems',
  other:              'Other',
}

const STATUS_LABELS: Record<string, string> = {
  submitted: 'Submitted', pending: 'Pending', in_progress: 'In Progress',
  completed: 'Completed', delivered: 'Delivered',
}

const STATUS_COLORS: Record<string, string> = {
  submitted:   'bg-blue-100 text-blue-800',
  pending:     'bg-amber-100 text-amber-800',
  in_progress: 'bg-purple-100 text-purple-800',
  completed:   'bg-green-100 text-green-800',
  delivered:   'bg-teal-100 text-teal-800',
}

const emptyForm = { name: '', email: '', phone: '', company: '', notes: '' }

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading]     = useState(true)
  const [showForm, setShowForm]   = useState(false)
  const [form, setForm]           = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving]       = useState(false)
  const [error, setError]         = useState<string | null>(null)

  // Detail panel
  const [selected, setSelected]       = useState<Customer | null>(null)
  const [srList, setSrList]           = useState<ServiceRequest[]>([])
  const [loadingSRs, setLoadingSRs]   = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  const fetchCustomers = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false })
    setCustomers((data ?? []) as Customer[])
    setLoading(false)
  }, [])

  useEffect(() => { fetchCustomers() }, [fetchCustomers])

  useEffect(() => {
    if (!selected) { setSrList([]); return }
    setLoadingSRs(true)
    fetch(`/api/admin/service-requests?customer_id=${selected.id}`)
      .then(r => r.json())
      .then(data => { setSrList(Array.isArray(data) ? data : []); setLoadingSRs(false) })
      .catch(() => setLoadingSRs(false))
  }, [selected])

  useEffect(() => {
    if (selected) {
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    }
  }, [selected])

  function openView(c: Customer) {
    setSelected(prev => prev?.id === c.id ? null : c)
  }

  function openNew() {
    setEditingId(null); setForm(emptyForm); setError(null); setShowForm(true)
  }

  function openEdit(c: Customer) {
    setEditingId(c.id)
    setForm({ name: c.name, email: c.email ?? '', phone: c.phone ?? '', company: c.company ?? '', notes: c.notes ?? '' })
    setError(null); setShowForm(true)
  }

  function cancel() { setShowForm(false); setEditingId(null); setForm(emptyForm) }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null)
    const payload = {
      name:    form.name.trim(),
      email:   form.email.trim() || null,
      phone:   form.phone.trim() || null,
      company: form.company.trim() || null,
      notes:   form.notes.trim() || null,
    }
    if (editingId) {
      const { error: err } = await supabase.from('customers').update(payload as any).eq('id', editingId)
      if (err) { setError(err.message); setSaving(false); return }
    } else {
      const { error: err } = await supabase.from('customers').insert(payload as any)
      if (err) { setError(err.message); setSaving(false); return }
    }
    setSaving(false); cancel(); fetchCustomers()
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete customer "${name}"? This cannot be undone.`)) return
    await supabase.from('customers').delete().eq('id', id)
    if (selected?.id === id) setSelected(null)
    fetchCustomers()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold font-display text-gray-900">Customers</h1>
        <button onClick={openNew}
          className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Plus size={16} /> Add Customer
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 mb-6 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-base font-semibold text-gray-900">{editingId ? 'Edit Customer' : 'New Customer'}</h2>
            <button type="button" onClick={cancel} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
          </div>
          {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
              <input value={form.company} onChange={e => setForm(p => ({ ...p, company: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy resize-none" />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="submit" disabled={saving}
              className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors disabled:opacity-60">
              <Check size={15} /> {saving ? 'Saving…' : editingId ? 'Update' : 'Add Customer'}
            </button>
            <button type="button" onClick={cancel}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 px-4 py-2 rounded-lg border border-gray-300 hover:border-gray-400 transition-colors">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {loading ? (
          <p className="text-sm text-gray-400 p-8 text-center">Loading customers…</p>
        ) : customers.length === 0 ? (
          <p className="text-sm text-gray-400 p-8 text-center">No customers yet. Add your first customer above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Company</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Added</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {customers.map(c => (
                  <tr key={c.id} className={`hover:bg-gray-50 ${selected?.id === c.id ? 'bg-brand-navy/5' : ''}`}>
                    <td className="px-4 py-3 font-medium text-gray-900">{c.name}</td>
                    <td className="px-4 py-3 text-gray-500">{c.company ?? '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{c.email ?? '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{c.phone ?? '—'}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(c.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button onClick={() => openView(c)} className="text-brand-navy hover:text-brand-navy-dark font-medium flex items-center gap-1">
                          <ChevronRight size={13} className={`transition-transform ${selected?.id === c.id ? 'rotate-90' : ''}`} />
                          View
                        </button>
                        <button onClick={() => openEdit(c)} className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
                          <Pencil size={13} /> Edit
                        </button>
                        <button onClick={() => handleDelete(c.id, c.name)} className="text-red-500 hover:text-red-700 font-medium flex items-center gap-1">
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Customer detail + service requests panel */}
      {selected && (
        <div ref={panelRef} className="mt-6 bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
            <div>
              <h2 className="text-base font-semibold text-gray-900">{selected.name}</h2>
              {selected.company && <p className="text-xs text-gray-400 mt-0.5">{selected.company}</p>}
            </div>
            <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
          </div>

          {/* Contact info */}
          <div className="px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-gray-100">
            <div>
              <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">Email</p>
              <p className="text-sm text-gray-700">{selected.email ?? '—'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">Phone</p>
              <p className="text-sm text-gray-700">{selected.phone ?? '—'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">Customer since</p>
              <p className="text-sm text-gray-700">{new Date(selected.created_at).toLocaleDateString()}</p>
            </div>
            {selected.notes && (
              <div className="col-span-2 md:col-span-4">
                <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">Notes</p>
                <p className="text-sm text-gray-600">{selected.notes}</p>
              </div>
            )}
          </div>

          {/* Service requests */}
          <div className="px-6 py-4">
            <div className="flex items-center gap-2 mb-4">
              <ClipboardList size={15} className="text-gray-400" />
              <h3 className="text-sm font-semibold text-gray-700">Service Requests</h3>
              {!loadingSRs && (
                <span className="ml-1 text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{srList.length}</span>
              )}
            </div>

            {loadingSRs ? (
              <p className="text-sm text-gray-400 py-4 text-center">Loading…</p>
            ) : srList.length === 0 ? (
              <p className="text-sm text-gray-400 py-4 text-center">No service requests linked to this customer yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[500px]">
                  <thead className="border-b border-gray-100">
                    <tr>
                      <th className="pb-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Date</th>
                      <th className="pb-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Service</th>
                      <th className="pb-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Vessel</th>
                      <th className="pb-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Status</th>
                      <th className="pb-2"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {srList.map(sr => (
                      <tr key={sr.id} className="hover:bg-gray-50">
                        <td className="py-2.5 pr-4 text-xs text-gray-400 whitespace-nowrap">
                          {new Date(sr.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-2.5 pr-4 text-gray-700">
                          {SERVICE_TYPE_LABELS[sr.service_type] ?? sr.service_type}
                        </td>
                        <td className="py-2.5 pr-4 text-gray-500 text-xs">
                          {(sr.vessel as any)?.name ?? sr.vessel_name ?? '—'}
                        </td>
                        <td className="py-2.5 pr-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[sr.status] ?? 'bg-gray-100 text-gray-600'}`}>
                            {STATUS_LABELS[sr.status] ?? sr.status}
                          </span>
                        </td>
                        <td className="py-2.5 text-right">
                          <Link href={`/admin/service-requests/${sr.id}`}
                            className="text-brand-navy hover:text-brand-red text-xs font-medium">
                            View →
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
      )}
    </div>
  )
}
