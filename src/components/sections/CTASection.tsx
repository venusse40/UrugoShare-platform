import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { Search, Home, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 py-20">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <FadeIn>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">
            Join Today
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Empowering affordable and<br className="hidden md:block" /> trusted student living
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
            Over 100,000 students across Rwanda deserve safe, verified, affordable
            housing. Join UrugoShare free and find your perfect room and the right
            people to share it with.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/find-housing"
              className="inline-flex items-center gap-2 bg-white text-urugo-teal-900 hover:bg-urugo-amber-50 font-semibold px-7 py-3.5 rounded-full transition-colors shadow-md"
            >
              <Search size={18} />
              Find Housing
            </Link>
            <Link
              href="/list-property"
              className="inline-flex items-center gap-2 border border-white/30 text-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              <Home size={18} />
              List a Property
            </Link>
          </div>

          <p className="mt-8 text-white/40 text-sm flex items-center justify-center gap-1.5">
            Free to join · Verified listings only · No broker fees
            <ArrowRight size={13} />
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
