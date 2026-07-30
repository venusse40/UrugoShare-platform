import FadeIn from "@/components/FadeIn";
import Avatar from "@/components/ui/Avatar";
import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonialsData";

export default function TestimonialsSection() {
  return (
    <section className="bg-white dark:bg-urugo-dark-surface py-20">
      <div className="max-w-7xl mx-auto px-5">
        <FadeIn className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-urugo-amber-600 mb-3">
            Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white mb-4">
            What students and landlords say
          </h2>
          <p className="text-urugo-ink/60 dark:text-white/60 max-w-xl mx-auto text-lg">
            Real people, real homes, real results across Rwanda.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ id, name, role, university, avatar, text, rating, type }, i) => (
            <FadeIn key={id} delay={i * 0.08}>
              <div className="bg-urugo-cloud dark:bg-urugo-dark-bg rounded-2xl p-7 h-full border border-urugo-teal-100 dark:border-urugo-dark-border hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-urugo-amber-500 text-urugo-amber-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-urugo-ink/70 dark:text-white/70 leading-relaxed flex-1 mb-6">
                  &ldquo;{text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <Avatar src={avatar} alt={name} size="md" />
                  <div>
                    <p className="text-sm font-semibold text-urugo-ink dark:text-white">{name}</p>
                    <p className="text-xs text-urugo-ink/50 dark:text-white/50">
                      {university ? `${role} · ${university}` : role}
                    </p>
                  </div>
                  <span
                    className={`ml-auto text-xs font-medium px-2.5 py-1 rounded-full ${
                      type === "landlord"
                        ? "bg-urugo-amber-100 text-urugo-amber-700 dark:bg-urugo-amber-900/20 dark:text-urugo-amber-400"
                        : "bg-urugo-teal-100 text-urugo-teal-700 dark:bg-urugo-teal-900/20 dark:text-urugo-teal-300"
                    }`}
                  >
                    {type === "landlord" ? "Landlord" : "Student"}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
