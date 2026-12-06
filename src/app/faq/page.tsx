"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { services } from "@/lib/services-data";

const faqCategories = [
  {
    category: "Before Your Visit",
    faqs: [
      {
        q: "How is pricing determined?",
        a: "Service fees vary based on the age, service history and condition of individual items. We always provide a written estimate before carrying out any work, so there are no surprises.",
      },
      {
        q: "How long will my repair or service take?",
        a: "Service times vary depending on the nature of the work. It's impossible to give a firm timeframe before we've had a chance to inspect the item — we'll give you a realistic estimate once we've assessed the work required.",
      },
      {
        q: "Do you sell equipment as well as service it?",
        a: "Yes. While we're not primarily a retail outlet, we are agents for a number of leading manufacturers and can supply most items we service. We carry a stock of common spare parts used in our servicing work.",
      },
      {
        q: "Can I watch while my equipment is being serviced?",
        a: "We have a viewing window in our workshop and we're happy to arrange limited on-site observation during servicing. Please let us know in advance so we can accommodate you.",
      },
      {
        q: "Do I need to make an appointment?",
        a: "For most services, yes. It's best to call ahead so we can allocate time for your equipment. For simple drop-offs you're welcome to come in during business hours.",
      },
    ],
  },
  {
    category: "Collection, Haulage & Remote Service",
    faqs: [
      {
        q: "Can you collect equipment from my boat?",
        a: "Yes. We offer a collection service priced according to the size and location of the equipment. Contact us to arrange collection and get a quote.",
      },
      {
        q: "Can you haul and launch my dinghy?",
        a: "Yes. We offer haul and launch services using our trailer or yours at our local slip at Sammies Yard. Contact us to arrange.",
      },
      {
        q: "Can you service equipment from other islands?",
        a: "Yes. We regularly work on equipment shipped from across the Eastern Caribbean. We can assist with shipping logistics and return your equipment once the work is complete.",
      },
      {
        q: "My boat is at anchor — can you come to me?",
        a: "In some cases, yes. Contact us to discuss your specific situation and we'll let you know if a site visit is feasible.",
      },
    ],
  },
  {
    category: "Life Rafts & Safety Equipment",
    faqs: [
      {
        q: "How often does a life raft need to be serviced?",
        a: "Most manufacturers and maritime authorities require annual inspection. Some SOLAS-certified rafts allow extended service intervals (up to 3 years) depending on the vessel type and flag state. We'll advise on what's required for your raft.",
      },
      {
        q: "Can you service any brand of life raft?",
        a: "We service and certify a wide range of makes and models. Contact us with your life raft make and model and we'll confirm we can service it.",
      },
      {
        q: "What happens if my life raft fails inspection?",
        a: "We'll identify what needs to be repaired or replaced and provide a detailed quote. We won't re-certify equipment that isn't safe — your safety is our priority.",
      },
    ],
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4 text-left font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
      >
        <span>{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 ml-4 text-brand-navy transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block bg-brand-red text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded mb-4">
            Help
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-white/60 mt-3 max-w-md mx-auto">
            Can&apos;t find your answer?{" "}
            <Link href="/contact" className="text-white underline hover:no-underline">
              Contact us
            </Link>{" "}
            and we&apos;ll help.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-14">
          {faqCategories.map((cat) => (
            <div key={cat.category}>
              <h2 className="font-display text-xl font-bold text-brand-navy mb-5 pb-3 border-b-2 border-brand-red inline-block">
                {cat.category}
              </h2>
              <div className="space-y-3">
                {cat.faqs.map((faq) => (
                  <FaqItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Service-specific FAQs callout */}
      <section className="py-14 bg-brand-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-brand-navy mb-5">
            Service-Specific Questions
          </h2>
          <p className="text-gray-600 mb-6">
            Each of our service pages includes questions specific to that
            service. Select a service below to find more detailed answers.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}#faq`}
                className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-100 hover:border-brand-navy/30 hover:shadow-sm transition-all group text-sm"
              >
                <span className="font-medium text-gray-700 group-hover:text-brand-navy">
                  {s.shortTitle}
                </span>
                <ArrowRight size={15} className="text-gray-400 group-hover:text-brand-red transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-brand-navy text-center">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl font-black text-white mb-3">
            Still have questions?
          </h2>
          <p className="text-white/60 mb-7 text-sm">
            Our team is happy to answer any questions about our services, pricing
            or how to arrange a visit.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
