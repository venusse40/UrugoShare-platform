import FadeIn from "@/components/FadeIn";
import { stats } from "@/data/siteData";

export default function StatsSection() {
  return (
    <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 py-16">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, label, sublabel }, i) => (
            <FadeIn key={label} delay={i * 0.1} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-white mb-1">{value}</p>
              <p className="text-sm font-semibold text-white/80 mb-0.5">{label}</p>
              <p className="text-xs text-white/50">{sublabel}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
