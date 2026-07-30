import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import CTASection from "@/components/sections/CTASection";
import { BadgeCheck, Search, Users, FileText, Star, Shield } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const studentSteps = [
  { icon: BadgeCheck, title: "Create & Verify", description: "Sign up with your university email or upload your student ID. Get verified in 24 hours." },
  { icon: Search, title: "Search & Filter", description: "Browse verified listings near your campus. Filter by budget, type, gender preference, and more." },
  { icon: Users, title: "Match Roommates", description: "Our algorithm finds compatible roommates based on lifestyle, budget, and study habits." },
  { icon: FileText, title: "Split Costs", description: "Use the calculator to divide rent, utilities, and bills fairly. Share the breakdown with your group." },
  { icon: Star, title: "Move In & Review", description: "Sign the digital agreement, move in, and leave an honest review to help future students." },
];

const landlordSteps = [
  { icon: BadgeCheck, title: "Verify Identity", description: "Submit your National ID and Unique Parcel Identifier (UPI) for property verification." },
  { icon: FileText, title: "List Your Property", description: "Create a detailed listing with photos, amenities, and availability for student groups." },
  { icon: Users, title: "Receive Applications", description: "Pre-formed student groups apply directly. Review verified profiles before approving." },
  { icon: Shield, title: "Sign Agreement", description: "Complete the digital rental agreement in-platform. No paperwork, no middlemen." },
  { icon: Star, title: "Collect Reviews", description: "Build your landlord reputation through two-way ratings after each tenancy." },
];

export default function HowItWorksPage() {
  return (
    <main>
      <Navbar />

      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-20">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">How UrugoShare Works</h1>
          <p className="text-white/70 text-lg">From search to settled — in five simple steps.</p>
        </div>
      </section>

      {/* Homepage how-it-works section reused */}
      <HowItWorksSection />

      {/* Detailed breakdowns */}
      <section className="bg-urugo-cloud dark:bg-urugo-dark-bg py-20">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Students */}
            <div>
              <FadeIn>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-urugo-teal-100 dark:bg-urugo-teal-900/30 flex items-center justify-center">
                    <Users size={18} className="text-urugo-teal-700" />
                  </div>
                  <h2 className="text-2xl font-bold text-urugo-ink dark:text-white">For Students</h2>
                </div>
              </FadeIn>
              <div className="space-y-5">
                {studentSteps.map(({ icon: Icon, title, description }, i) => (
                  <FadeIn key={title} delay={i * 0.08}>
                    <div className="flex gap-4 bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
                      <div className="w-10 h-10 rounded-full bg-urugo-teal-50 dark:bg-urugo-teal-900/20 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-urugo-teal-700" />
                      </div>
                      <div>
                        <h3 className="font-bold text-urugo-ink dark:text-white mb-1">{title}</h3>
                        <p className="text-sm text-urugo-ink/60 dark:text-white/60">{description}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            {/* Landlords */}
            <div>
              <FadeIn>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-urugo-amber-100 dark:bg-urugo-amber-900/20 flex items-center justify-center">
                    <BadgeCheck size={18} className="text-urugo-amber-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-urugo-ink dark:text-white">For Landlords</h2>
                </div>
              </FadeIn>
              <div className="space-y-5">
                {landlordSteps.map(({ icon: Icon, title, description }, i) => (
                  <FadeIn key={title} delay={i * 0.08}>
                    <div className="flex gap-4 bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
                      <div className="w-10 h-10 rounded-full bg-urugo-amber-50 dark:bg-urugo-amber-900/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-urugo-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-urugo-ink dark:text-white mb-1">{title}</h3>
                        <p className="text-sm text-urugo-ink/60 dark:text-white/60">{description}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
