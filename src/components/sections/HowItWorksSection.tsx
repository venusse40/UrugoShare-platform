import FadeIn from "@/components/FadeIn";
import { BadgeCheck, Search, Users, FileText, Star } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: BadgeCheck,
    title: "Verify",
    description: "Sign up with your university email or student ID. Get your verified badge in 24 hours.",
  },
  {
    number: "02",
    icon: Search,
    title: "Match",
    description: "Browse verified listings or let the algorithm surface compatible roommate groups near you.",
  },
  {
    number: "03",
    icon: Users,
    title: "Connect",
    description: "Message landlords and roommates in-app. No broker fees. No middlemen. No surprises.",
  },
  {
    number: "04",
    icon: FileText,
    title: "Split Costs",
    description: "Use the cost splitting calculator to divide rent and bills clearly among your group.",
  },
  {
    number: "05",
    icon: Star,
    title: "Review",
    description: "Leave honest ratings after your stay. Help the next student make a smarter choice.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-white dark:bg-urugo-dark-surface py-20">
      <div className="max-w-7xl mx-auto px-5">
        <FadeIn className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-urugo-amber-600 mb-3">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white mb-4">
            Five steps from search to settled
          </h2>
          <p className="text-urugo-ink/60 dark:text-white/60 max-w-xl mx-auto text-lg">
            We handle the messy parts so you can focus on your studies.
          </p>
        </FadeIn>

        {/* Desktop timeline */}
        <div className="hidden md:flex items-start gap-0 relative mb-4">
          {/* Connector line */}
          <div className="absolute top-8 left-[10%] right-[10%] h-0.5 bg-urugo-teal-100 dark:bg-urugo-dark-border z-0" />

          {steps.map(({ number, icon: Icon, title, description }, i) => (
            <FadeIn key={number} delay={i * 0.1} className="flex-1 flex flex-col items-center text-center relative z-10 px-3">
              <div className="w-16 h-16 rounded-full bg-urugo-cloud dark:bg-urugo-dark-bg border-2 border-urugo-teal-200 dark:border-urugo-dark-border flex items-center justify-center mb-4 relative">
                <Icon size={22} className="text-urugo-teal-700" />
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-urugo-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-bold text-urugo-ink dark:text-white mb-2">{title}</h3>
              <p className="text-xs text-urugo-ink/60 dark:text-white/60 leading-relaxed">{description}</p>
            </FadeIn>
          ))}
        </div>

        {/* Mobile list */}
        <div className="md:hidden space-y-5">
          {steps.map(({ number, icon: Icon, title, description }, i) => (
            <FadeIn key={number} delay={i * 0.08}>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-urugo-teal-50 dark:bg-urugo-teal-900/20 border-2 border-urugo-teal-200 dark:border-urugo-dark-border flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-urugo-teal-700" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 flex-1 bg-urugo-teal-100 dark:bg-urugo-dark-border mt-2" />
                  )}
                </div>
                <div className="pb-5">
                  <span className="text-xs font-semibold text-urugo-amber-600 mb-1 block">{number}</span>
                  <h3 className="font-bold text-urugo-ink dark:text-white mb-1">{title}</h3>
                  <p className="text-sm text-urugo-ink/60 dark:text-white/60 leading-relaxed">{description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
