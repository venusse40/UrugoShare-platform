"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { faqs } from "@/data/faqsData";

const categories = [
  { id: "all", label: "All" },
  { id: "verification", label: "Verification" },
  { id: "matching", label: "Matching" },
  { id: "payments", label: "Payments" },
  { id: "scams", label: "Scams" },
  { id: "privacy", label: "Privacy" },
  { id: "universities", label: "Universities" },
  { id: "landlords", label: "Landlords" },
  { id: "support", label: "Support" },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filtered = selectedCategory === "all"
    ? faqs
    : faqs.filter((f) => f.category === selectedCategory);

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-20">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-white/15 flex items-center justify-center">
            <HelpCircle size={28} className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Frequently Asked Questions</h1>
          <p className="text-white/70 text-lg">Find answers to common questions about UrugoShare.</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-5 py-12">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(({ id, label }) => (
            <button key={id} onClick={() => { setSelectedCategory(id); setOpenIndex(null); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === id
                  ? "bg-urugo-teal-700 text-white"
                  : "bg-white dark:bg-urugo-dark-surface border border-urugo-teal-100 dark:border-urugo-dark-border text-urugo-ink/70 dark:text-white/60 hover:border-urugo-teal-300"
              }`}>
              {label}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="space-y-3 mb-12">
          {filtered.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border">
              <p className="text-urugo-ink/60 dark:text-white/60">No FAQs found in this category.</p>
            </div>
          ) : filtered.map((faq, i) => (
            <motion.div key={faq.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border overflow-hidden">
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-start justify-between gap-4 p-6 text-left">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-7 h-7 rounded-full bg-urugo-teal-100 dark:bg-urugo-teal-900/30 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-urugo-teal-700 font-bold text-xs">Q</span>
                  </div>
                  <h3 className="text-base font-semibold text-urugo-ink dark:text-white">{faq.question}</h3>
                </div>
                <ChevronDown size={20} className={`text-urugo-ink/50 dark:text-white/50 shrink-0 mt-0.5 transition-transform duration-200 ${openIndex === i ? "rotate-180" : ""}`} />
              </button>

              {openIndex === i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }} className="px-6 pb-6 pl-[4.25rem]">
                  <p className="text-sm text-urugo-ink/70 dark:text-white/70 leading-relaxed mb-4">{faq.answer}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-urugo-ink/50 dark:text-white/40">Was this helpful?</span>
                    <button className="text-xs font-semibold text-urugo-amber-600 hover:text-urugo-amber-700 transition-colors">
                      Yes ({faq.helpful})
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-br from-urugo-teal-50 to-urugo-amber-50 dark:from-urugo-teal-900/20 dark:to-urugo-amber-900/20 rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-8 text-center">
          <h2 className="text-2xl font-bold text-urugo-ink dark:text-white mb-3">Still have questions?</h2>
          <p className="text-urugo-ink/60 dark:text-white/60 mb-6">Can't find the answer you're looking for? Our support team is ready to help.</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a href="/contact"
              className="bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-7 py-3 rounded-full transition-colors">
              Contact Support
            </a>
            <a href="mailto:uwonkundanellyblande@gmail.com"
              className="border border-urugo-teal-300 dark:border-urugo-dark-border text-urugo-ink dark:text-white font-semibold px-7 py-3 rounded-full hover:bg-white dark:hover:bg-urugo-dark-surface transition-colors">
              Send Email
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
