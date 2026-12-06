import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "For Sale" };

export default function ForSalePage() {
  return (
    <>
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            For Sale
          </h1>
          <p className="text-white/60 mt-3">
            Pre-owned marine equipment for sale
          </p>
        </div>
      </section>
      <section className="py-20 bg-white text-center">
        <div className="max-w-md mx-auto px-4">
          <p className="text-gray-500 mb-6">
            Check back soon for available items, or{" "}
            <Link href="/contact" className="text-brand-red hover:underline">
              contact us
            </Link>{" "}
            to ask about current stock.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-brand-red text-white font-semibold px-5 py-2.5 rounded-md hover:bg-brand-red-dark transition-colors text-sm"
          >
            Back to Home <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
