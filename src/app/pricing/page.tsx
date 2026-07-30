import { CheckCircle, XCircle } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { pricingPlans } from "@/data/siteData";

export default function PricingPage() {
  return (
    <main>
      <Navbar />

      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-24">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Simple, transparent pricing
          </h1>
          <p className="text-white/70 text-lg">
            Start free. Upgrade when you need more.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 -mt-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {pricingPlans.map((plan, i) => (
            <FadeIn key={plan.id} delay={i * 0.1}>
              <div className={`relative rounded-2xl border p-8 flex flex-col h-full ${
                plan.highlight
                  ? "bg-urugo-teal-700 border-urugo-teal-600 shadow-2xl scale-105"
                  : "bg-white dark:bg-urugo-dark-surface border-urugo-teal-100 dark:border-urugo-dark-border shadow-sm"
              }`}>
                {plan.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-urugo-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    {plan.badge}
                  </span>
                )}

                <div className="mb-6">
                  <h2 className={`text-xl font-bold mb-1 ${plan.highlight ? "text-white" : "text-urugo-ink dark:text-white"}`}>
                    {plan.name}
                  </h2>
                  <p className={`text-sm mb-4 ${plan.highlight ? "text-white/70" : "text-urugo-ink/60 dark:text-white/60"}`}>
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-urugo-ink dark:text-white"}`}>
                      {plan.price === 0 ? "Free" : `${plan.price.toLocaleString()} RWF`}
                    </span>
                    {plan.price > 0 && (
                      <span className={`text-sm ${plan.highlight ? "text-white/60" : "text-urugo-ink/50 dark:text-white/50"}`}>
                        /{plan.period}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle size={15} className={`shrink-0 mt-0.5 ${plan.highlight ? "text-urugo-amber-300" : "text-urugo-teal-600"}`} />
                      <span className={plan.highlight ? "text-white/90" : "text-urugo-ink/80 dark:text-white/80"}>{f}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm opacity-40">
                      <XCircle size={15} className={`shrink-0 mt-0.5 ${plan.highlight ? "text-white" : "text-urugo-ink dark:text-white"}`} />
                      <span className={plan.highlight ? "text-white" : "text-urugo-ink dark:text-white"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a href={plan.ctaHref}
                  className={`block text-center font-semibold px-6 py-3.5 rounded-full transition-colors ${
                    plan.highlight
                      ? "bg-white text-urugo-teal-900 hover:bg-urugo-amber-50"
                      : "bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white"
                  }`}>
                  {plan.cta}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* FAQ teaser */}
        <FadeIn className="mt-16 text-center">
          <p className="text-urugo-ink/60 dark:text-white/60 mb-2">
            Have questions about pricing?
          </p>
          <a href="/faq" className="text-urugo-amber-600 hover:text-urugo-amber-700 font-semibold transition-colors">
            Read our FAQ →
          </a>
        </FadeIn>
      </div>

      <Footer />
    </main>
  );
}
