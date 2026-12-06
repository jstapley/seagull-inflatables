'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Link from 'next/link'
import { Plus, Pencil, Trash2, X, Check, ChevronRight, ClipboardList } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

interface Customer { id: string; name: string }

interface Vessel {
  id: string
  name: string
  vessel_type: string | null
  registration: string | null
  make: string | null
  model: string | null
  year: number | null
  length_ft: number | null
  owner_id: string | null
  notes: string | null
  created_at: string
  owner?: Customer | null
}

interface ServiceRequest {
  id: string
  created_at: string
  service_type: string
  status: string
  contact_name: string
  description: string | null
  customer: { id: string; name: string } | null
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

const emptyForm = {
  name: '', vessel_type: '', registration: '', make: '', model: '',
  year: '', length_ft: '', owner_id: '', notes: '',
}

export default function VesselsPage() {
  const [vessels, setVessels]     = useState<Vessel[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading]     = useState(true)
  const [showForm, setShowForm]   = useState(false)
  const [form, setForm]           = useState(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving]       = useState(false)
  const [error, setError]         = useState<string | null>(null)

  // Detail panel
  const [selected, setSelected]     = useState<Vessel | null>(null)
  const [srList, setSrList]         = useState<ServiceRequest[]>([])
  const [loadingSRs, setLoadingSRs] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    const [{ data: vs }, { data: cs }] = await Promise.all([
      supabase.from('vessels').select('*, owner:customers(id, name)').order('created_at', { ascending: false }),
      supabase.from('customers').select('id, name').order('name'),
    ])
    setVessels((vs ?? []) as unknown as Vessel[])
    setCustomers((cs ?? []) as unknown as Customer[])
    setLoading(false)
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  useEffect(() => {
    if (!selected) { setSrList([]); return }
    setLoadingSRs(true)
    fetch(`/api/admin/service-requests?vessel_id=${selected.id}`)
      .then(r => r.json())
      .then(data => { setSrList(Array.isArray(data) ? data : []); setLoadingSRs(false) })
      .catch(() => setLoadingSRs(false))
  }, [selected])

  useEffect(() => {
    if (selected) {
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
    }
  }, [selected])

  function openView(v: Vessel) {
    setSelected(prev => prev?.id === v.id ? null : v)
  }

  function openNew() { setEditingId(null); setForm(emptyForm); setError(null); setShowForm(true) }

  function openEdit(v: Vessel) {
    setEditingId(v.id)
    setForm({
      name: v.name, vessel_type: v.vessel_type ?? '', registration: v.registration ?? '',
      make: v.make ?? '', model: v.model ?? '', year: v.year?.toString() ?? '',
      length_ft: v.length_ft?.toString() ?? '', owner_id: v.owner_id ?? '', notes: v.notes ?? '',
    })
    setError(null); setShowForm(true)
  }

  function cancel() { setShowForm(false); setEditingId(null); setForm(emptyForm) }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null)
    const payload = {
      name:         form.name.trim(),
      vessel_type:  form.vessel_type.trim() || null,
      registration: form.registration.trim() || null,
      make:         form.make.trim() || null,
      model:        form.model.trim() || null,
      year:         form.year ? parseInt(form.year) : null,
      length_ft:    form.length_ft ? parseFloat(form.length_ft) : null,
      owner_id:     form.owner_id || null,
      notes:        form.notes.trim() || null,
    }
    if (editingId) {
      const { error: err } = await supabase.from('vessels').update(payload).eq('id', editingId)
      if (err) { setError(err.message); setSaving(false); return }
    } else {
      const { error: err } = await supabase.from('vessels').insert(payload)
      if (err) { setError(err.message); setSaving(false); return }
    }
    setSaving(false); cancel(); fetchData()
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete vessel "${name}"? This cannot be undone.`)) return
    await supabase.from('vessels').delete().eq('id', id)
    if (selected?.id === id) setSelected(null)
    fetchData()
  }

  const field = (key: keyof typeof emptyForm) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(p => ({ ...p, [key]: e.target.value })),
  })

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold font-display text-gray-900">Vessels</h1>
        <button onClick={openNew}
          className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          <Plus size={16} /> Add Vessel
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 mb-6 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-base font-semibold text-gray-900">{editingId ? 'Edit Vessel' : 'New Vessel'}</h2>
            <button type="button" onClick={cancel} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
          </div>
          {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vessel Name *</label>
              <input required {...field('name')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <input placeholder="e.g. Sailboat, Motorboat, Dinghy" {...field('vessel_type')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Make</label>
              <input placeholder="e.g. Beneteau" {...field('make')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
              <input {...field('model')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Registration</label>
              <input {...field('registration')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
              <input type="number" min="1900" max="2030" {...field('year')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Length (ft)</label>
              <input type="number" step="0.1" min="0" {...field('length_ft')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Owner</label>
              <select {...field('owner_id')} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy bg-white">
                <option value="">— No owner assigned —</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea {...field('notes')} rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy resize-none" />
          </div>
          <div className="flex gap-3 pt-1">
            <button type="submit" disabled={saving}
              className="flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors disabled:opacity-60">
              <Check size={15} /> {saving ? 'Saving…' : editingId ? 'Update' : 'Add Vessel'}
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
          <p className="text-sm text-gray-400 p-8 text-center">Loading vessels…</p>
        ) : vessels.length === 0 ? (
          <p className="text-sm text-gray-400 p-8 text-center">No vessels yet. Add your first vessel above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[700px]">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Make / Model</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Registration</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Owner</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {vessels.map(v => (
                  <tr key={v.id} className={`hover:bg-gray-50 ${selected?.id === v.id ? 'bg-brand-navy/5' : ''}`}>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {v.name}
                      {v.year && <span className="ml-1.5 text-xs text-gray-400">{v.year}</span>}
                    </td>
                    <td className="px-4 py-3 text-gray-500">{v.vessel_type ?? '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{[v.make, v.model].filter(Boolean).join(' ') || '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{v.registration ?? '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{(v.owner as any)?.name ?? '—'}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button onClick={() => openView(v)} className="text-brand-navy hover:text-brand-navy-dark font-medium flex items-center gap-1">
                          <ChevronRight size={13} className={`transition-transform ${selected?.id === v.id ? 'rotate-90' : ''}`} />
                          View
                        </button>
                        <button onClick={() => openEdit(v)} className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
                          <Pencil size={13} /> Edit
                        </button>
                        <button onClick={() => handleDelete(v.id, v.name)} className="text-red-500 hover:text-red-700 font-medium flex items-center gap-1">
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

      {/* Vessel detail + service requests panel */}
      {selected && (
        <div ref={panelRef} className="mt-6 bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
            <div>
              <h2 className="text-base font-semibold text-gray-900">{selected.name}</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {[selected.vessel_type, selected.make, selected.model, selected.year].filter(Boolean).join(' · ')}
              </p>
            </div>
            <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
          </div>

          {/* Vessel details */}
          <div className="px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-gray-100">
            <div>
              <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">Registration</p>
              <p className="text-sm text-gray-700">{selected.registration ?? '—'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">Length</p>
              <p className="text-sm text-gray-700">{selected.length_ft ? `${selected.length_ft} ft` : '—'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-0.5 uppercase tracking-wide">Owner</p>
              <p className="text-sm text-gray-700">{(selected.owner as any)?.name ?? '—'}</p>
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
              <p className="text-sm text-gray-400 py-4 text-center">No service requests linked to this vessel yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[500px]">
                  <thead className="border-b border-gray-100">
                    <tr>
                      <th className="pb-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Date</th>
                      <th className="pb-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Service</th>
                      <th className="pb-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Contact</th>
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
                          {(sr.customer as any)?.name ?? sr.contact_name}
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
