import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle, ChevronRight, ArrowLeft } from "lucide-react";
import { services, getServiceBySlug } from "@/lib/services-data";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  // Other services for the sidebar
  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-72 md:h-96 flex items-end">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-brand-navy-dark/50 to-brand-navy-dark/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-10 w-full">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 text-white/60 text-xs mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={12} />
            <span className="text-white">{service.shortTitle}</span>
          </nav>
          <span className="inline-block bg-brand-red text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded mb-3">
            {service.certifications?.[0] ?? "Marine Services"}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            {service.title}
          </h1>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <p className="text-lg text-gray-500 font-medium mb-6 leading-relaxed border-l-4 border-brand-red pl-4">
                {service.tagline}
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-base">
                {service.fullDescription}
              </p>

              {/* What's included */}
              <h2 className="font-display text-2xl font-bold text-brand-navy mb-5">
                What&apos;s Included
              </h2>
              <ul className="space-y-3 mb-10">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle
                      size={18}
                      className="text-brand-red shrink-0 mt-0.5"
                    />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Brands */}
              {service.brands && (
                <div className="mb-10">
                  <h2 className="font-display text-2xl font-bold text-brand-navy mb-4">
                    Brands We Service
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {service.brands.map((brand) => (
                      <span
                        key={brand}
                        className="bg-brand-light border border-gray-200 text-brand-navy font-semibold text-sm px-4 py-2 rounded-full"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {service.certifications && (
                <div className="mb-10">
                  <h2 className="font-display text-2xl font-bold text-brand-navy mb-4">
                    Certifications & Standards
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {service.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="bg-brand-navy text-white text-sm px-4 py-2 rounded-full font-medium"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs */}
              {service.faqs && service.faqs.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-brand-navy mb-5">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {service.faqs.map((faq) => (
                      <div
                        key={faq.q}
                        className="bg-brand-light rounded-lg p-5"
                      >
                        <h3 className="font-semibold text-brand-navy mb-2">
                          {faq.q}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA card */}
              <div className="bg-brand-navy rounded-xl p-6 text-white sticky top-24">
                <h3 className="font-display font-bold text-xl mb-3">
                  Book This Service
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-5">
                  Ready to get started? Contact us for a quote or to arrange a
                  service appointment.
                </p>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold py-3 px-4 rounded-md transition-colors w-full text-sm mb-3"
                >
                  Get a Quote <ArrowRight size={15} />
                </Link>
                <a
                  href="tel:+12684606326"
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-4 rounded-md transition-colors w-full text-sm"
                >
                  Call +1 (268) 460-6326
                </a>
              </div>

              {/* Other services */}
              <div>
                <h3 className="font-display font-bold text-brand-navy text-base mb-3 uppercase tracking-wide text-sm">
                  Other Services
                </h3>
                <div className="space-y-2">
                  {otherServices.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:border-brand-navy/30 hover:bg-brand-light transition-colors group text-sm"
                    >
                      <span className="text-gray-700 group-hover:text-brand-navy font-medium">
                        {s.shortTitle}
                      </span>
                      <ChevronRight
                        size={15}
                        className="text-gray-400 group-hover:text-brand-red transition-colors"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Back link */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-brand-navy hover:text-brand-red font-medium text-sm transition-colors"
            >
              <ArrowLeft size={15} />
              Back to all services
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-brand-light py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-brand-navy mb-3">
            Need something else?
          </h2>
          <p className="text-gray-500 mb-7 leading-relaxed">
            We offer seven specialist marine safety services from our facility in
            Falmouth, Antigua. If you&apos;re not sure what you need, just get
            in touch — we&apos;ll point you in the right direction.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white font-semibold px-6 py-3 rounded-md transition-colors"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
