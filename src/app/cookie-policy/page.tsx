import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Cookie Policy for Seagull Inflatables — what cookies we use and how to manage them.',
}

export default function CookiePolicyPage() {
  return (
    <>
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-brand-red text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded mb-4">
            Legal
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">Cookie Policy</h1>
          <p className="text-white/60 mt-3">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="prose prose-gray max-w-none space-y-10">

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">What Are Cookies?</h2>
              <p className="text-gray-600 leading-relaxed">
                Cookies are small text files placed on your device when you visit a website. They allow the website to remember your preferences and understand how you use the site. Some cookies are essential for the website to function; others are optional and used for analytics or personalisation.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">Cookies We Use</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-gray-600 border-collapse">
                  <thead>
                    <tr className="bg-brand-light">
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Cookie</th>
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Type</th>
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Purpose</th>
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['gully_cookie_consent', 'Necessary', 'Stores your cookie consent preference so the banner does not reappear on every visit', 'Persistent (localStorage)'],
                      ['sb-*', 'Necessary', 'Supabase authentication session cookies used to maintain your admin session (admin portal only)', 'Session'],
                    ].map(([name, type, purpose, duration]) => (
                      <tr key={name}>
                        <td className="p-3 border border-gray-200 font-mono text-xs">{name}</td>
                        <td className="p-3 border border-gray-200">
                          <span className={`inline-block text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded ${
                            type === 'Necessary' ? 'bg-blue-50 text-blue-700' : 'bg-yellow-50 text-yellow-700'
                          }`}>
                            {type}
                          </span>
                        </td>
                        <td className="p-3 border border-gray-200">{purpose}</td>
                        <td className="p-3 border border-gray-200 text-xs">{duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-gray-500 text-sm mt-3">
                We do not currently use advertising or third-party tracking cookies. If we add analytics in future, this policy will be updated and your consent will be requested.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">Your Consent</h2>
              <p className="text-gray-600 leading-relaxed">
                When you first visit this website, you will see a cookie consent banner. You can choose to accept all cookies or restrict to necessary cookies only. Your preference is saved in your browser's local storage.
              </p>
              <p className="text-gray-600 mt-3 leading-relaxed">
                You can withdraw or change your consent at any time by clearing your browser's local storage or cookies. In most browsers this can be done via <strong>Settings → Privacy → Clear Browsing Data</strong>.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">Managing Cookies in Your Browser</h2>
              <p className="text-gray-600 mb-3 leading-relaxed">
                You can control and delete cookies through your browser settings. Note that disabling necessary cookies may affect the functionality of this website. For guidance, visit:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 text-sm">
                <li>Google Chrome: Settings → Privacy and security → Cookies</li>
                <li>Safari: Preferences → Privacy</li>
                <li>Firefox: Options → Privacy & Security</li>
                <li>Microsoft Edge: Settings → Cookies and site permissions</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">More Information</h2>
              <p className="text-gray-600 leading-relaxed">
                For more information about how we handle your personal data, please read our{' '}
                <Link href="/privacy-policy" className="text-brand-red hover:underline">Privacy Policy</Link>.
                If you have questions about our use of cookies, contact us at{' '}
                <a href="mailto:info@seagullinflatables.com" className="text-brand-red hover:underline">info@seagullinflatables.com</a>.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
