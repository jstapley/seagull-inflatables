import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions for use of the Seagull Inflatables website and services.',
}

export default function TermsPage() {
  return (
    <>
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-brand-red text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded mb-4">
            Legal
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">Terms &amp; Conditions</h1>
          <p className="text-white/60 mt-3">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="prose prose-gray max-w-none space-y-10">

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">1. Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                By accessing and using this website (<strong>seagullinflatables.com</strong>), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use this website.
              </p>
              <p className="text-gray-600 mt-3 leading-relaxed">
                These terms are governed by the laws of <strong>Antigua and Barbuda</strong>, including the Data Protection Act 2013, the Electronic Transactions Act, and any other applicable legislation.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">2. Use of This Website</h2>
              <p className="text-gray-600 mb-3 leading-relaxed">You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of any third party. You must not:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Submit false, misleading, or fraudulent information through any form on this site</li>
                <li>Submit identity documents or personal data belonging to another person without their consent</li>
                <li>Attempt to gain unauthorised access to any part of this website or its backend systems</li>
                <li>Use automated tools to scrape, crawl, or extract content or data from this website</li>
                <li>Use this website to transmit spam, malware, or any other harmful content</li>
                <li>Impersonate Seagull Inflatables Ltd or any of its employees</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">3. Service Requests</h2>
              <p className="text-gray-600 leading-relaxed">
                Submitting a service request through this website does not constitute a confirmed booking or binding contract. All service requests are subject to availability and confirmation by our team. We will contact you to confirm scope, pricing, and scheduling before any work commences.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">4. Intellectual Property</h2>
              <p className="text-gray-600 leading-relaxed">
                All content on this website — including text, images, logos, graphics, and design — is the property of Seagull Inflatables Ltd or its licensors and is protected by copyright. You may not reproduce, distribute, or use any content without our express written permission.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">5. Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed">
                This website and its content are provided "as is" without warranty of any kind, express or implied. While we make every effort to ensure the accuracy of information on this site, Seagull Inflatables Ltd shall not be liable for any direct, indirect, incidental, or consequential loss arising from:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mt-3">
                <li>Errors, omissions, or inaccuracies in website content</li>
                <li>Interruptions or unavailability of this website</li>
                <li>Third-party service disruptions (hosting, email, database providers)</li>
                <li>Unauthorised access to data beyond our reasonable control</li>
              </ul>
              <p className="text-gray-600 mt-3 leading-relaxed">
                Nothing in these terms limits our liability for matters that cannot be excluded by law, including liability for death or personal injury caused by negligence.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">6. Privacy and Data Protection</h2>
              <p className="text-gray-600 leading-relaxed">
                Your use of this website is also governed by our{' '}
                <a href="/privacy-policy" className="text-brand-red hover:underline">Privacy Policy</a>, which is incorporated into these Terms by reference. We comply with the Antigua and Barbuda Data Protection Act 2013.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">7. Third-Party Links</h2>
              <p className="text-gray-600 leading-relaxed">
                This website may contain links to external websites. These links are provided for convenience only. Seagull Inflatables Ltd is not responsible for the content, privacy practices, or availability of any third-party website.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">8. Governing Law</h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms and Conditions are governed by and construed in accordance with the laws of Antigua and Barbuda. Any disputes arising from the use of this website shall be subject to the exclusive jurisdiction of the courts of Antigua and Barbuda.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">9. Changes to These Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to update these Terms and Conditions at any time. The date at the top of this page reflects the most recent revision. Continued use of this website after any changes constitutes your acceptance of the updated terms.
              </p>
            </div>

            <div className="bg-brand-light rounded-xl p-6 mt-8">
              <h2 className="font-display text-lg font-bold text-brand-navy mb-2">Contact Us</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                If you have questions about these Terms and Conditions, please contact us at{' '}
                <a href="mailto:info@seagullinflatables.com" className="text-brand-red hover:underline">info@seagullinflatables.com</a>{' '}
                or by phone at{' '}
                <a href="tel:+12684606326" className="text-brand-red hover:underline">+1 (268) 460-6326</a>.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
