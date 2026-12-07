"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

// Can't export metadata from client component — move to a server wrapper if needed
// export const metadata: Metadata = { title: "Contact Us" };

const inputClass = 'w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent transition'

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', vessel: '', service: '', message: '', consent: false })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.consent) {
      setError('Please confirm your consent to the collection of your personal data.')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone || undefined, vessel: form.vessel || undefined, service: form.service || undefined, message: form.message }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }
      setSubmitted(true)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <CheckCircle size={56} className="text-green-500 mb-5" />
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Message Received!</h3>
        <p className="text-gray-500 max-w-sm">
          Thank you for getting in touch. We&apos;ll get back to you as soon as possible — usually within one business day.
        </p>
        <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', vessel: '', service: '', message: '', consent: false }) }} className="mt-6 text-brand-red text-sm font-medium hover:underline">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg border border-red-200">{error}</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Name <span className="text-brand-red">*</span></label>
          <input type="text" required value={form.name} onChange={set('name')} className={inputClass} placeholder="Your full name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Email <span className="text-brand-red">*</span></label>
          <input type="email" required value={form.email} onChange={set('email')} className={inputClass} placeholder="your@email.com" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone <span className="text-gray-400">(optional)</span></label>
          <input type="tel" value={form.phone} onChange={set('phone')} className={inputClass} placeholder="+1 (268) 000-0000" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Vessel Name <span className="text-gray-400">(optional)</span></label>
          <input type="text" value={form.vessel} onChange={set('vessel')} className={inputClass} placeholder="M/Y Example" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Required <span className="text-gray-400">(optional)</span></label>
        <select value={form.service} onChange={set('service')} className={`${inputClass} text-gray-700 bg-white`}>
          <option value="">Select a service</option>
          <option>Life Rafts &amp; LSA</option>
          <option>Inflatables, Dinghies &amp; Tenders</option>
          <option>Fire Extinguishers</option>
          <option>Outboard Engines</option>
          <option>GMDSS Radio</option>
          <option>Fabric Covers</option>
          <option>ANSUL R102 Systems</option>
          <option>Other / Not sure</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Message <span className="text-brand-red">*</span></label>
        <textarea required rows={6} value={form.message} onChange={set('message')} className={`${inputClass} resize-none`} placeholder="Tell us about your vessel and what service you need..." />
      </div>

      {/* Consent */}
      <div className="flex items-start gap-3 pt-1">
        <input
          id="contact-consent"
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => setForm(prev => ({ ...prev, consent: e.target.checked }))}
          className="mt-0.5 h-4 w-4 accent-brand-navy shrink-0"
        />
        <label htmlFor="contact-consent" className="text-sm text-gray-600 leading-relaxed">
          I consent to Seagull Inflatables Ltd collecting and storing my personal information to respond to my enquiry, in accordance with their{' '}
          <a href="/privacy-policy" className="text-brand-red hover:underline">Privacy Policy</a>. *
        </label>
      </div>

      <button type="submit" disabled={submitting} className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-semibold py-3.5 rounded-lg transition-colors text-base disabled:opacity-60">
        {submitting ? 'Sending…' : 'Send Message'}
      </button>
      <p className="text-xs text-gray-400 text-center">We respond to all enquiries within one business day.</p>
    </form>
  )
}

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-brand-red text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded mb-4">
            Get in Touch
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            Contact Us
          </h1>
          <p className="text-white/60 mt-3 max-w-md mx-auto">
            Our team is ready to help. Send us a message and we&apos;ll be in
            touch promptly.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-brand-navy mb-6">
                  Find Us
                </h2>

                <div className="space-y-6">
                  <a href="tel:+12684606326" className="flex items-start gap-4 group">
                    <div className="bg-brand-navy/10 group-hover:bg-brand-red p-3 rounded-lg transition-colors shrink-0">
                      <Phone size={20} className="text-brand-navy group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wide">Phone</p>
                      <p className="text-gray-800 font-semibold">+1 (268) 460-6326</p>
                    </div>
                  </a>

                  <a href="mailto:info@seagullinflatables.com" className="flex items-start gap-4 group">
                    <div className="bg-brand-navy/10 group-hover:bg-brand-red p-3 rounded-lg transition-colors shrink-0">
                      <Mail size={20} className="text-brand-navy group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wide">Email</p>
                      <p className="text-gray-800 font-semibold">info@seagullinflatables.com</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="bg-brand-navy/10 p-3 rounded-lg shrink-0">
                      <MapPin size={20} className="text-brand-navy" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wide">Address</p>
                      <p className="text-gray-800 font-semibold leading-relaxed">
                        Cobbs Cross Main Road<br />
                        Falmouth, St Pauls<br />
                        Antigua and Barbuda
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-brand-navy/10 p-3 rounded-lg shrink-0">
                      <Clock size={20} className="text-brand-navy" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wide">Hours</p>
                      <p className="text-gray-800 font-semibold">
                        Mon–Fri: 8:00am – 5:00pm<br />
                        Sat: By appointment
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-light rounded-xl p-5">
                <h3 className="font-display font-bold text-brand-navy text-base mb-2">
                  Equipment from Other Islands?
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We regularly service equipment shipped from across the Eastern
                  Caribbean. Contact us and we&apos;ll help arrange the
                  logistics.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 bg-brand-light rounded-2xl p-8">
              <h2 className="font-display text-2xl font-bold text-brand-navy mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
