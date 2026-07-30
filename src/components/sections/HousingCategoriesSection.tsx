import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    slug: "apartment",
    label: "Apartments",
    tagline: "Modern multi-unit complexes",
    description:
      "Secure compounds with shared or private rooms, consistent utilities, and modern amenities. Best for students seeking structured co-living.",
    image: "/houses/kicukiro-house.jpg",
    priceFrom: "150,000 RWF/mo",
    tag: "Premium",
    tagColor: "bg-urugo-teal-700 text-white",
  },
  {
    slug: "bungalow",
    label: "Residential Bungalows",
    tagline: "Spacious compound houses",
    description:
      "Standalone homes with multiple bedrooms, a courtyard, and large shared spaces. Ideal for pre-matched groups splitting high rent down to affordable rates.",
    image: "/houses/nyamirambo-house.jpg",
    priceFrom: "80,000 RWF/mo",
    tag: "Popular",
    tagColor: "bg-urugo-amber-500 text-white",
  },
  {
    slug: "ghetto",
    label: "Ghettos (Ibipangu)",
    tagline: "Budget-friendly single rooms",
    description:
      "Compact, affordable self-contained rooms or annexes with shared external amenities. Perfect for ultra-budget-conscious, independent students close to campus.",
    image: "/houses/kimironko-house.jpg",
    priceFrom: "90,000 RWF/mo",
    tag: "Budget",
    tagColor: "bg-green-600 text-white",
  },
];

export default function HousingCategoriesSection() {
  return (
    <section className="bg-urugo-cloud dark:bg-urugo-dark-bg py-20">
      <div className="max-w-7xl mx-auto px-5">
        <FadeIn className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-urugo-amber-600 mb-3">
            Housing Categories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white mb-4">
            From ultra-budget annexes to<br className="hidden md:block" /> modern apartments
          </h2>
          <p className="text-urugo-ink/60 dark:text-white/60 max-w-xl mx-auto text-lg">
            UrugoShare covers every budget range — find the right style and share it.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {categories.map(
            ({ slug, label, tagline, description, image, priceFrom, tag, tagColor }, i) => (
              <FadeIn key={slug} delay={i * 0.12}>
                <Link
                  href={`/find-housing?type=${slug}`}
                  className="group block bg-white dark:bg-urugo-dark-surface rounded-2xl overflow-hidden border border-urugo-teal-100 dark:border-urugo-dark-border hover:shadow-lg hover:-translate-y-1 transition-all duration-200 h-full"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={image}
                      alt={label}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${tagColor}`}>
                      {tag}
                    </span>
                    <p className="absolute bottom-3 left-4 text-white text-xs font-medium">
                      From {priceFrom}
                    </p>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-semibold text-urugo-amber-600 mb-1">{tagline}</p>
                    <h3 className="text-xl font-bold text-urugo-ink dark:text-white mb-3">{label}</h3>
                    <p className="text-sm text-urugo-ink/60 dark:text-white/60 leading-relaxed mb-5">
                      {description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-urugo-teal-700 dark:text-urugo-teal-300 group-hover:gap-2.5 transition-all">
                      Browse {label} <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            )
          )}
        </div>

        <FadeIn className="text-center">
          <Link
            href="/find-housing"
            className="inline-flex items-center gap-2 bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-8 py-3.5 rounded-full transition-colors"
          >
            Browse All Properties <ArrowRight size={16} />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
