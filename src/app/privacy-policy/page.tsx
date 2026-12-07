import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Seagull Inflatables Ltd — how we collect, use, and protect your personal data under the Antigua and Barbuda Data Protection Act 2013.',
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-brand-red text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded mb-4">
            Legal
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">Privacy Policy</h1>
          <p className="text-white/60 mt-3">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="prose prose-gray max-w-none space-y-10">

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">1. Who We Are</h2>
              <p className="text-gray-600 leading-relaxed">
                <strong>Seagull Inflatables Ltd</strong> ("we", "us", "our") is the data controller responsible for the personal information collected through this website. We are located at:
              </p>
              <address className="not-italic text-gray-600 mt-3 pl-4 border-l-2 border-brand-navy/20 leading-relaxed">
                Seagull Inflatables Ltd<br />
                Cobbs Cross Main Road<br />
                Falmouth, St Pauls<br />
                Antigua and Barbuda<br />
                Email: <a href="mailto:info@seagullinflatables.com" className="text-brand-red hover:underline">info@seagullinflatables.com</a><br />
                Phone: <a href="tel:+12684606326" className="text-brand-red hover:underline">+1 (268) 460-6326</a>
              </address>
              <p className="text-gray-600 mt-4 leading-relaxed">
                This policy is issued in accordance with the <strong>Antigua and Barbuda Data Protection Act, 2013</strong>.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">2. What Personal Data We Collect</h2>
              <p className="text-gray-600 mb-3 leading-relaxed">When you submit a service request or contact us through this website, we collect:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Contact information:</strong> your name, email address, and telephone number</li>
                <li><strong>Vessel information:</strong> the name of your vessel (optional)</li>
                <li><strong>Service details:</strong> the type of service requested and any description you provide</li>
                <li><strong>Communication records:</strong> messages you send us via our contact form</li>
              </ul>
              <p className="text-gray-600 mt-3 leading-relaxed">
                We do <strong>not</strong> currently collect government-issued identification documents, payment card details, or other sensitive personal data through this website. If such information becomes necessary for a specific service, we will notify you separately and obtain your explicit written consent before collecting it.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">3. Why We Collect It (Legal Basis)</h2>
              <p className="text-gray-600 mb-3 leading-relaxed">We collect and process your personal data for the following purposes:</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-gray-600 border-collapse">
                  <thead>
                    <tr className="bg-brand-light">
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Purpose</th>
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Legal Basis</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Responding to service requests and enquiries', 'Consent / Legitimate interest (responding to your request)'],
                      ['Providing marine safety servicing and repairs', 'Performance of a contract'],
                      ['Sending service updates and status notifications', 'Consent'],
                      ['Improving our website and services', 'Legitimate interest'],
                    ].map(([purpose, basis]) => (
                      <tr key={purpose}>
                        <td className="p-3 border border-gray-200">{purpose}</td>
                        <td className="p-3 border border-gray-200">{basis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">4. Data Minimisation</h2>
              <p className="text-gray-600 leading-relaxed">
                We only collect personal data that is strictly necessary for the purpose stated. Fields such as phone number and vessel name are optional on our forms. We do not collect data for undisclosed purposes.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">5. How Long We Keep Your Data</h2>
              <p className="text-gray-600 leading-relaxed">
                Service request records are retained for as long as is necessary to fulfil the service and to maintain accurate business records for regulatory and accounting purposes. Contact form messages are retained for as long as is reasonably necessary to respond to your enquiry. If you wish to request deletion of your records, see Section 7 below.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">6. Third-Party Service Providers</h2>
              <p className="text-gray-600 mb-3 leading-relaxed">
                We share your data only with trusted third-party services that are necessary to operate this website. Each acts as a data processor on our behalf:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-gray-600 border-collapse">
                  <thead>
                    <tr className="bg-brand-light">
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Provider</th>
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Purpose</th>
                      <th className="text-left p-3 font-semibold text-brand-navy border border-gray-200">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Supabase Inc.', 'Database storage for service requests and customer records', 'USA / EU'],
                      ['Resend Inc.', 'Transactional email delivery (service notifications)', 'USA'],
                      ['Vercel Inc.', 'Website hosting and content delivery', 'USA / Global CDN'],
                    ].map(([provider, purpose, location]) => (
                      <tr key={provider}>
                        <td className="p-3 border border-gray-200 font-medium">{provider}</td>
                        <td className="p-3 border border-gray-200">{purpose}</td>
                        <td className="p-3 border border-gray-200">{location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                Data transferred outside of Antigua and Barbuda is subject to appropriate safeguards as required by the DPA 2013. We do not sell your personal data to any third party.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">7. Your Rights Under the DPA 2013</h2>
              <p className="text-gray-600 mb-3 leading-relaxed">You have the following rights regarding your personal data:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li><strong>Right of Access:</strong> request a copy of the personal data we hold about you</li>
                <li><strong>Right of Correction:</strong> request that inaccurate or incomplete data be corrected</li>
                <li><strong>Right of Erasure:</strong> request that your personal data be deleted ("right to be forgotten")</li>
                <li><strong>Right to Object:</strong> object to or withdraw consent for any specific use of your data</li>
                <li><strong>Right to Opt Out:</strong> opt out of any direct marketing or non-essential communications at any time</li>
              </ul>
              <p className="text-gray-600 mt-4 leading-relaxed">
                To exercise any of these rights, please contact us in writing at{' '}
                <a href="mailto:info@seagullinflatables.com" className="text-brand-red hover:underline">info@seagullinflatables.com</a>{' '}
                with the subject line <em>"Data Request"</em>. We will respond within 30 days.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">8. Cookies</h2>
              <p className="text-gray-600 leading-relaxed">
                This website uses essential cookies required for its operation. We may also use analytics cookies with your consent. For full details, please see our{' '}
                <Link href="/cookie-policy" className="text-brand-red hover:underline">Cookie Policy</Link>.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">9. Security</h2>
              <p className="text-gray-600 leading-relaxed">
                We take appropriate technical and organisational measures to protect your personal data against loss, misuse, and unauthorised access, in accordance with Section 20 of the DPA 2013. These measures include HTTPS encryption in transit, encrypted database storage, and restricted access controls for administrative systems.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-3">10. Changes to This Policy</h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time. The date at the top of this page reflects the most recent revision. Continued use of this website after any changes constitutes acceptance of the updated policy.
              </p>
            </div>

            <div className="bg-brand-light rounded-xl p-6 mt-8">
              <h2 className="font-display text-lg font-bold text-brand-navy mb-2">Questions or Concerns?</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                If you have any questions about this Privacy Policy or how we handle your personal data, please contact us at{' '}
                <a href="mailto:info@seagullinflatables.com" className="text-brand-red hover:underline">info@seagullinflatables.com</a>{' '}
                or write to us at the address above. For formal complaints, you may also contact the{' '}
                <strong>Office of the Information Commissioner, Antigua and Barbuda</strong>.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
