'use client'

import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

const SERVICE_TYPES = {
  tender_inflatables: 'Tender Work & Inflatables',
  lsa:                'Life-Saving Appliances (LSA)',
  fire_suppression:   'Portable & Fixed Fire Suppression Systems',
  other:              'Other',
} as const

type ServiceTypeKey = keyof typeof SERVICE_TYPES

const inputClass =
  'w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent transition'

interface FormState {
  contact_name: string
  contact_email: string
  contact_phone: string
  vessel_name: string
  service_type: ServiceTypeKey | ''
  description: string
  consent: boolean
}

const emptyForm: FormState = {
  contact_name:  '',
  contact_email: '',
  contact_phone: '',
  vessel_name:   '',
  service_type:  '',
  description:   '',
  consent:       false,
}

export default function ServiceRequestPage() {
  const [form, setForm]       = useState<FormState>(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  function set(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.service_type) {
      setError('Please select a service type.')
      return
    }
    if (!form.consent) {
      setError('Please confirm your consent to the collection of your personal data.')
      return
    }
    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch('/api/service-request', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          contact_name:  form.contact_name.trim(),
          contact_email: form.contact_email.trim() || undefined,
          contact_phone: form.contact_phone.trim() || undefined,
          vessel_name:   form.vessel_name.trim()   || undefined,
          service_type:  form.service_type,
          description:   form.description.trim()   || undefined,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }

      setSubmitted(true)
      setForm(emptyForm)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* Page header */}
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-brand-red text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded mb-4">
            Book a Service
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            Service Request
          </h1>
          <p className="text-white/60 mt-3 max-w-md mx-auto">
            Submit your service request and our team will be in touch promptly to confirm your booking.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-brand-light rounded-2xl p-8">
            <h2 className="font-display text-2xl font-bold text-brand-navy mb-6">
              Request Details
            </h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle size={56} className="text-green-500 mb-5" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Request Received!</h3>
                <p className="text-gray-500 max-w-sm">
                  Thank you for submitting your service request. Our team will review it and get back to you within one business day.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-brand-red text-sm font-medium hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg border border-red-200">
                    {error}
                  </div>
                )}

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Contact Name <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.contact_name}
                      onChange={set('contact_name')}
                      className={inputClass}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={form.contact_email}
                      onChange={set('contact_email')}
                      className={inputClass}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {/* Phone + Vessel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Phone <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      value={form.contact_phone}
                      onChange={set('contact_phone')}
                      className={inputClass}
                      placeholder="+1 (268) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Vessel Name <span className="text-gray-400">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={form.vessel_name}
                      onChange={set('vessel_name')}
                      className={inputClass}
                      placeholder="M/Y Example"
                    />
                  </div>
                </div>

                {/* Service Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Type <span className="text-brand-red">*</span>
                  </label>
                  <div className="space-y-2.5">
                    {(Object.entries(SERVICE_TYPES) as [ServiceTypeKey, string][]).map(([value, label]) => (
                      <label
                        key={value}
                        className={`flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                          form.service_type === value
                            ? 'border-brand-navy bg-white ring-2 ring-brand-navy/20'
                            : 'border-gray-300 bg-white hover:border-brand-navy/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="service_type"
                          value={value}
                          checked={form.service_type === value}
                          onChange={set('service_type')}
                          className="accent-brand-navy"
                        />
                        <span className="text-sm font-medium text-gray-800">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Description / Notes <span className="text-gray-400">(optional)</span>
                  </label>
                  <textarea
                    rows={5}
                    value={form.description}
                    onChange={set('description')}
                    className={inputClass + ' resize-none'}
                    placeholder="Tell us about your vessel and what service you need. Include any relevant details such as make/model, service history, and urgency..."
                  />
                </div>

                {/* Consent */}
                <div className="flex items-start gap-3 pt-1">
                  <input
                    id="consent"
                    type="checkbox"
                    required
                    checked={form.consent}
                    onChange={(e) => setForm(prev => ({ ...prev, consent: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 accent-brand-navy shrink-0"
                  />
                  <label htmlFor="consent" className="text-sm text-gray-600 leading-relaxed">
                    I consent to Seagull Inflatables Ltd collecting and storing my personal information to process this service request, in accordance with their{' '}
                    <a href="/privacy-policy" className="text-brand-red hover:underline">Privacy Policy</a>. *
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-semibold py-3.5 rounded-lg transition-colors text-base disabled:opacity-60"
                >
                  {submitting ? 'Submitting…' : 'Submit Service Request'}
                </button>
                <p className="text-xs text-gray-400 text-center">
                  We respond to all service requests within one business day.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
