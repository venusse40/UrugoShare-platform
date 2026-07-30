import FadeIn from "@/components/FadeIn";
import { DollarSign, ShieldAlert, UserX } from "lucide-react";

const problems = [
  {
    icon: DollarSign,
    title: "Rent eats your budget",
    description:
      "Housing consumes up to 70% of a student's monthly income, leaving almost nothing for food, books, or transport.",
  },
  {
    icon: UserX,
    title: "No one to trust",
    description:
      "Moving in with strangers is risky — incompatible lifestyles, theft, and no way to verify who you're living with.",
  },
  {
    icon: ShieldAlert,
    title: "Brokers exploit students",
    description:
      "Traditional agents charge heavy upfront fees, show fake listings, and disappear once payment is made.",
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-white dark:bg-urugo-dark-surface py-20">
      <div className="max-w-7xl mx-auto px-5">
        <FadeIn className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-urugo-amber-600 mb-3">
            The Problem
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white mb-4">
            Student housing in Rwanda is<br className="hidden md:block" /> expensive, informal and risky
          </h2>
          <p className="text-urugo-ink/60 dark:text-white/60 max-w-xl mx-auto text-lg">
            Three core barriers stop students from thriving off campus.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map(({ icon: Icon, title, description }, i) => (
            <FadeIn key={title} delay={i * 0.12}>
              <div className="group bg-urugo-cloud dark:bg-urugo-dark-bg rounded-2xl p-8 h-full border border-urugo-teal-100 dark:border-urugo-dark-border hover:border-urugo-amber-300 dark:hover:border-urugo-amber-600 transition-all duration-200 hover:shadow-md">
                <div className="w-12 h-12 rounded-xl bg-urugo-amber-100 dark:bg-urugo-amber-900/20 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-urugo-amber-600" />
                </div>
                <h3 className="text-lg font-bold text-urugo-ink dark:text-white mb-3">{title}</h3>
                <p className="text-urugo-ink/60 dark:text-white/60 text-sm leading-relaxed">{description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
