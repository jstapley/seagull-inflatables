import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md mx-auto">
        {/* Gully looking confused */}
        <div className="relative w-56 h-56 mx-auto mb-6">
          <Image
            src="/images/gully-404.jpg"
            alt="Gully the Seagull, confused"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Speech bubble */}
        <div className="relative bg-white border-2 border-gray-200 rounded-2xl px-6 py-4 mb-2 shadow-md">
          {/* Triangle pointing down toward Gully */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[12px] border-t-gray-200" />
          <div className="absolute -bottom-[10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-white" />
          <p className="text-gray-700 text-sm font-medium leading-relaxed">
            I&apos;ve searched every dock, every boat ramp, even checked the
            bilge&hellip; this page is{" "}
            <span className="font-bold text-brand-red">nowhere to be found.</span>
          </p>
        </div>

        <div className="mt-8 space-y-1">
          <p className="text-5xl font-black text-brand-navy tracking-tight">404</p>
          <p className="text-gray-500 text-sm">Page not found</p>
        </div>

        <p className="text-gray-500 text-sm mt-4 leading-relaxed">
          Looks like this page drifted off. Try heading back to the home port,
          or give the team a shout.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <Link
            href="/"
            className="bg-brand-navy hover:bg-brand-navy-light text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="border border-gray-300 hover:border-brand-navy text-gray-700 hover:text-brand-navy px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
