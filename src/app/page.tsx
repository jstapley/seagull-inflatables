"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Shield,
  Wrench,
  Award,
  Users,
  ChevronDown,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { services } from "@/lib/services-data";

// ─── Trust Bar ────────────────────────────────────────────────────────────────
const trustStats = [
  { icon: Award, value: "37+", label: "Years in Business" },
  { icon: Users, value: "5", label: "Certified Technicians" },
  { icon: Shield, value: "35+", label: "Trusted Partners" },
  { icon: Wrench, value: "342", label: "Business Clients" },
];

// ─── FAQ data ─────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: "How is pricing determined?",
    a: "Service fees vary based on the age, service history and condition of individual items. We always provide a written estimate before carrying out any work, so there are no surprises.",
  },
  {
    q: "Do you sell equipment as well as service it?",
    a: "Yes. While we're not primarily a retail outlet, we are agents for a number of leading manufacturers and can supply most items we service. We also carry a stock of common spare parts used in our servicing work.",
  },
  {
    q: "How long will my repair or service take?",
    a: "Service times vary depending on the nature of the work. It's impossible to predict repair times before we've inspected an item — we'll give you a realistic timeframe once we've assessed the work required.",
  },
  {
    q: "Can you collect equipment from my boat?",
    a: "Yes. We offer a collection service priced according to the size and location of the equipment. Contact us to arrange collection.",
  },
  {
    q: "Can you haul and launch my dinghy?",
    a: "Yes, using our trailer or yours at our local slip at Sammies Yard. Contact us to arrange.",
  },
  {
    q: "Can you service equipment from other islands?",
    a: "Yes. We regularly work on equipment shipped from across the Eastern Caribbean and can assist with the return shipping once work is complete.",
  },
];

// ─── Accordion item ────────────────────────────────────────────────────────────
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

// ─── Contact form ──────────────────────────────────────────────────────────────
function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle size={48} className="text-green-500 mb-4" />
        <h3 className="text-xl font-bold text-gray-800 mb-2">Message Sent!</h3>
        <p className="text-gray-500">
          Thank you for getting in touch. We&apos;ll get back to you as soon as
          possible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent transition"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            required
            className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent transition"
            placeholder="your@email.com"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Vessel Name <span className="text-gray-400">(optional)</span>
        </label>
        <input
          type="text"
          className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent transition"
          placeholder="M/Y Example"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          How can we help?
        </label>
        <textarea
          required
          rows={5}
          className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent transition resize-none"
          placeholder="Tell us about your vessel and what service you need..."
        />
      </div>
      <button
        type="submit"
        className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-semibold py-3 rounded-md transition-colors"
      >
        Send Message
      </button>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[85vh] flex items-center">
        <Image
          src="/images/seagull-inflatables.png"
          alt="Seagull Inflatables facility in Falmouth, Antigua"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-brand-navy-dark/80" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 w-full">
          <div className="max-w-2xl">
            <span className="inline-block bg-brand-red text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded mb-6">
              Established 1987
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Antigua&apos;s Most Trusted{" "}
              <span className="text-brand-red">Marine Safety</span> Specialists
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl">
              Life raft servicing, fire safety equipment, inflatables, outboards
              and GMDSS certification — all under one roof in Falmouth, Antigua.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-7 py-3.5 rounded-md transition-colors text-base"
              >
                Get in Touch
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/service-request"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-md transition-colors text-base"
              >
                Service Request
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust Bar ── */}
      <section className="bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {trustStats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center"
              >
                <Icon size={28} className="text-brand-red mb-2" />
                <span className="font-display text-3xl font-black text-white">
                  {value}
                </span>
                <span className="text-white/60 text-sm mt-1">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="bg-brand-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">
                About Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-brand-navy mt-2 mb-5">
                Keeping Mariners Safe Since 1987
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Seagull Inflatables has been Antigua&apos;s premier marine
                safety service centre for over three decades. Operating from our
                purpose-built facility in Falmouth, our team of five certified
                technicians provides expert servicing, inspection and
                certification across the full spectrum of marine safety
                equipment.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                From SOLAS-certified life raft repacking to ANSUL fire
                suppression system installation, we serve recreational yachts,
                superyachts, charter vessels and commercial ships throughout
                Antigua and the Eastern Caribbean.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "SOLAS Certified",
                  "ANSUL R102 Certified",
                  "GMDSS Inspection Authority",
                  "Authorised Outboard Dealer",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <CheckCircle
                      size={15}
                      className="text-brand-red shrink-0"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-xl aspect-[4/3]">
              <Image
                src="/images/dinghies.jpg"
                alt="Seagull Inflatables workshop with ABSAR rescue vessel"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">
              What We Do
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-brand-navy mt-2">
              Our Services
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Comprehensive marine safety and equipment services for all vessel
              types — from cruising yachts to SOLAS commercial ships.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow aspect-[4/3] block"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-brand-navy-dark/40 to-transparent" />
                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <h3 className="font-display font-bold text-white text-base leading-snug mb-1">
                    {service.shortTitle}
                  </h3>
                  <p className="text-white/70 text-xs leading-snug mb-3 line-clamp-2">
                    {service.tagline}
                  </p>
                  <span className="inline-flex items-center gap-1 text-brand-red text-xs font-semibold group-hover:gap-2 transition-all">
                    Learn more <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Clients Banner ── */}
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-white mb-3">
            Trusted by the Caribbean Fleet
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm leading-relaxed mb-8">
            We&apos;ve serviced hundreds of vessels across the Eastern Caribbean
            — from day-charter RIBs to SOLAS superyachts. If it floats and
            needs safety equipment, we can help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Book a Service <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-brand-navy mt-2">
              Common Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-8">
            Can&apos;t find what you&apos;re looking for?{" "}
            <Link
              href="/contact"
              className="text-brand-red font-medium hover:underline"
            >
              Get in touch
            </Link>{" "}
            and we&apos;ll be happy to help.
          </p>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">
                Get in Touch
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-brand-navy mt-2 mb-5">
                Contact Us
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you need a quote, want to book a service, or just have a
                question — our team is ready to help. Drop us a message and
                we&apos;ll get back to you promptly.
              </p>

              <div className="space-y-5">
                <a
                  href="tel:+12684606326"
                  className="flex items-center gap-4 group"
                >
                  <div className="bg-brand-navy/10 group-hover:bg-brand-red p-3 rounded-lg transition-colors">
                    <Phone
                      size={20}
                      className="text-brand-navy group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Phone</p>
                    <p className="text-gray-800 font-medium">
                      +1 (268) 460-6326
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:info@seagullinflatables.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="bg-brand-navy/10 group-hover:bg-brand-red p-3 rounded-lg transition-colors">
                    <Mail
                      size={20}
                      className="text-brand-navy group-hover:text-white transition-colors"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Email</p>
                    <p className="text-gray-800 font-medium">
                      info@seagullinflatables.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-navy/10 p-3 rounded-lg">
                    <MapPin size={20} className="text-brand-navy" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Address</p>
                    <p className="text-gray-800 font-medium leading-relaxed">
                      Cobbs Cross Main Road
                      <br />
                      Falmouth, St Pauls
                      <br />
                      Antigua and Barbuda
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-light rounded-xl p-8">
              <h3 className="font-display font-bold text-brand-navy text-xl mb-6">
                Send Us a Message
              </h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
