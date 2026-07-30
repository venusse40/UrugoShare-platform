import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import {
  BadgeCheck,
  Users,
  SplitSquareHorizontal,
  Star,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "Verified Student Profiles",
    description:
      "Register with your university email or student ID. Every profile is checked before going live.",
  },
  {
    icon: Users,
    title: "Smart Roommate Matching",
    description:
      "Algorithm matches you on budget, campus, lifestyle, sleep schedule, cleanliness, and more.",
  },
  {
    icon: SplitSquareHorizontal,
    title: "Secure Cost Splitting",
    description:
      "Split rent, utilities, internet, and bills transparently — reducing costs by 50% or more.",
  },
  {
    icon: Star,
    title: "Peer Ratings & Reviews",
    description:
      "Two-way rating system keeps students and landlords accountable and builds community trust.",
  },
  {
    icon: MessageCircle,
    title: "In-App Communication",
    description:
      "Message landlords and potential roommates directly — no brokers, no WhatsApp strangers.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Landlord Portal",
    description:
      "Landlords verify via National ID + UPI land registry. Fake listings are eliminated at source.",
    highlight: true,
  },
];

export default function SolutionSection() {
  return (
    <section className="bg-urugo-cloud dark:bg-urugo-dark-bg py-20">
      <div className="max-w-7xl mx-auto px-5">
        <FadeIn className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-urugo-amber-600 mb-3">
            Our Solution
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white mb-4">
            One platform built around trust<br className="hidden md:block" /> and affordability
          </h2>
          <p className="text-urugo-ink/60 dark:text-white/60 max-w-xl mx-auto text-lg">
            UrugoShare replaces brokers with a verified, smart, student-first system.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, description, highlight }, i) => (
            <FadeIn key={title} delay={i * 0.08}>
              <div
                className={`rounded-2xl p-7 h-full border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${
                  highlight
                    ? "bg-urugo-teal-700 border-urugo-teal-600 text-white"
                    : "bg-white dark:bg-urugo-dark-surface border-urugo-teal-100 dark:border-urugo-dark-border"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${
                    highlight
                      ? "bg-white/15"
                      : "bg-urugo-teal-50 dark:bg-urugo-teal-900/30"
                  }`}
                >
                  <Icon
                    size={20}
                    className={highlight ? "text-white" : "text-urugo-teal-700"}
                  />
                </div>
                <h3
                  className={`text-base font-bold mb-2 ${
                    highlight ? "text-white" : "text-urugo-ink dark:text-white"
                  }`}
                >
                  {title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    highlight ? "text-white/75" : "text-urugo-ink/60 dark:text-white/60"
                  }`}
                >
                  {description}
                </p>

                {highlight && (
                  <Link
                    href="/list-property"
                    className="inline-flex items-center gap-1.5 mt-5 text-sm font-semibold text-white/90 hover:text-white transition-colors"
                  >
                    List a property <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
