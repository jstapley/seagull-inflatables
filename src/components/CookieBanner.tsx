'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const STORAGE_KEY = 'gully_cookie_consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setVisible(true)
    }
  }, [])

  function accept(level: 'all' | 'necessary') {
    localStorage.setItem(STORAGE_KEY, level)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-brand-navy border-t border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="text-white/80 text-sm flex-1 leading-relaxed">
          We use essential cookies to operate this site. With your consent, we may also use analytics cookies to improve your experience.
          By clicking &ldquo;Accept All&rdquo; you agree to our{' '}
          <Link href="/cookie-policy" className="underline text-white hover:text-white/70 transition-colors">
            Cookie Policy
          </Link>{' '}
          and{' '}
          <Link href="/privacy-policy" className="underline text-white hover:text-white/70 transition-colors">
            Privacy Policy
          </Link>.
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => accept('necessary')}
            className="text-white/60 hover:text-white text-sm font-medium transition-colors whitespace-nowrap"
          >
            Necessary Only
          </button>
          <button
            onClick={() => accept('all')}
            className="bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2 rounded-md transition-colors whitespace-nowrap"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}
