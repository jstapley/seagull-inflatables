import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { services } from "@/lib/services-data";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/images/seagull-logo.gif"
              alt="Seagull Inflatables"
              width={140}
              height={60}
              className="h-14 w-auto mb-4 rounded"
            />
            <p className="text-white/70 text-sm leading-relaxed">
              Antigua's most trusted marine safety specialists since 1987.
              Expert technicians. SOLAS-certified services. All under one roof
              in Falmouth, Antigua.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://facebook.com/seagullinflatables"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="bg-white/10 hover:bg-brand-red px-3 py-1.5 rounded-md transition-colors text-xs font-semibold"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com/seagullinflatables"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="bg-white/10 hover:bg-brand-red px-3 py-1.5 rounded-md transition-colors text-xs font-semibold"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Our Services
            </h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/#about", label: "About Us" },
                { href: "/faq", label: "FAQs" },
                { href: "/news", label: "News" },
                { href: "/for-sale", label: "For Sale" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+12684606326"
                  className="flex items-start gap-2.5 text-white/70 hover:text-white text-sm transition-colors"
                >
                  <Phone size={15} className="mt-0.5 shrink-0" />
                  <span>+1 (268) 460-6326</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@seagullinflatables.com"
                  className="flex items-start gap-2.5 text-white/70 hover:text-white text-sm transition-colors"
                >
                  <Mail size={15} className="mt-0.5 shrink-0" />
                  <span>info@seagullinflatables.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5 text-white/70 text-sm">
                  <MapPin size={15} className="mt-0.5 shrink-0" />
                  <span>
                    Cobbs Cross Main Road
                    <br />
                    Falmouth, St Pauls
                    <br />
                    Antigua and Barbuda
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-white/50 text-xs">
          <p>
            &copy; {new Date().getFullYear()} Seagull Inflatables Ltd. All
            rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white/80 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/80 transition-colors">Terms &amp; Conditions</Link>
            <Link href="/cookie-policy" className="hover:text-white/80 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
