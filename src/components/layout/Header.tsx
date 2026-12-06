"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { services } from "@/lib/services-data";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/faq", label: "FAQs" },
    { href: "/contact", label: "Contact" },
    { href: "/news", label: "News" },
    { href: "/for-sale", label: "For Sale" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top bar */}
      <div className="bg-brand-navy text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center text-sm">
          <span className="hidden sm:block text-white/80">
            Falmouth, Antigua and Barbuda
          </span>
          <a
            href="tel:+12684606326"
            className="flex items-center gap-1.5 hover:text-white/80 transition-colors ml-auto sm:ml-0"
          >
            <Phone size={13} />
            <span>+1 (268) 460-6326</span>
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/seagull-logo.gif"
              alt="Seagull Inflatables"
              width={150}
              height={65}
              className="h-12 md:h-14 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1 font-medium text-gray-700 text-sm">
            {navLinks.slice(0, 2).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3 py-2 rounded-md transition-colors hover:text-brand-red ${
                    pathname === link.href ? "text-brand-red" : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            {/* Services dropdown */}
            <li ref={dropdownRef} className="relative">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors hover:text-brand-red ${
                  pathname.startsWith("/services") ? "text-brand-red" : ""
                }`}
              >
                Services
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-100 shadow-xl rounded-lg overflow-hidden z-50">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-brand-navy hover:text-white transition-colors border-b border-gray-50 last:border-0"
                      onClick={() => setServicesOpen(false)}
                    >
                      {s.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {navLinks.slice(2).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3 py-2 rounded-md transition-colors hover:text-brand-red ${
                    pathname === link.href ? "text-brand-red" : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center bg-brand-red text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-brand-red-dark transition-colors"
            >
              Get a Quote
            </Link>
            <button
              className="md:hidden p-2 text-gray-700 hover:text-brand-red transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2.5 text-gray-700 font-medium hover:text-brand-red transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile services accordion */}
            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-between w-full px-3 py-2.5 text-gray-700 font-medium hover:text-brand-red transition-colors"
              >
                Services
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              {servicesOpen && (
                <div className="ml-4 border-l-2 border-brand-navy/20 pl-3 space-y-1 mt-1">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="block py-2 text-sm text-gray-600 hover:text-brand-red transition-colors"
                    >
                      {s.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2.5 text-gray-700 font-medium hover:text-brand-red transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-3 border-t border-gray-100">
              <Link
                href="/contact"
                className="block w-full text-center bg-brand-red text-white px-4 py-3 rounded-md font-semibold hover:bg-brand-red-dark transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
