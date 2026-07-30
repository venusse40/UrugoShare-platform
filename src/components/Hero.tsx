import Link from "next/link";
import { Search, Home } from "lucide-react";
import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[640px] flex items-center">
      <HeroSlider />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 w-full">
        <span className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-medium px-3 py-1.5 rounded-full mb-6">
          Verified students · Verified landlords
        </span>

        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
            Find a trusted room, and the right people to share it with.
          </h1>
          <p className="mt-5 text-lg text-white/80">
            Empowering Affordable and Trusted Student Living in Rwanda.
            UrugoShare connects verified university students with verified
            housing — no broker fees, no lump-sum surprises, no guessing
            who you&apos;ll live with.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/find-housing"
              className="inline-flex items-center gap-2 bg-white text-urugo-teal-900 font-semibold px-6 py-3 rounded-full hover:bg-white/90 transition-colors"
            >
              <Search size={18} />
              Find Housing
            </Link>
            <Link
              href="/list-property"
              className="inline-flex items-center gap-2 border border-white/40 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              <Home size={18} />
              List a Property
            </Link>
          </div>

          <p className="mt-6 text-sm text-white/60">
            Free to join with your university email · Pay rent with MTN MoMo or Airtel Money
          </p>
        </div>
      </div>
    </section>
  );
}