"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, BadgeCheck, MessageCircle, SlidersHorizontal,
  Moon, Sun, Flame, Waves, BookOpen, Music
} from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Avatar from "@/components/ui/Avatar";
import { roommates } from "@/data/roommatesData";

const lifestyleIcons: Record<string, React.ElementType> = {
  early: Sun, late: Moon, flexible: Waves,
  quiet: BookOpen, music: Music, lively: Flame,
};

function CompatibilityRing({ value }: { value: number }) {
  const color = value >= 90 ? "#3d3b22" : value >= 75 ? "#a8742f" : "#6b481d";
  return (
    <div className="relative w-16 h-16">
      <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
        <circle cx="32" cy="32" r="26" fill="none" stroke="#e8e3cc" strokeWidth="6" />
        <circle cx="32" cy="32" r="26" fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={`${(value / 100) * 163.4} 163.4`}
          strokeLinecap="round" className="transition-all duration-700" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-urugo-ink dark:text-white">
        {value}%
      </span>
    </div>
  );
}

export default function RoommateMatchingPage() {
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<"all" | "female" | "male">("all");
  const [connectedIds, setConnectedIds] = useState<Set<string>>(new Set());

  const filtered = roommates.filter(
    (r) => filter === "all" || r.gender === filter
  );

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-24">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <Users size={13} /> Smart Compatibility Matching
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Find your perfect roommate
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Our algorithm matches you on budget, university, lifestyle, study habits,
            sleep schedule, and more — showing a compatibility score for each match.
          </p>
          <button
            onClick={() => setShowForm((p) => !p)}
            className="mt-8 inline-flex items-center gap-2 bg-white text-urugo-teal-900 hover:bg-urugo-amber-50 font-semibold px-7 py-3.5 rounded-full transition-colors"
          >
            <SlidersHorizontal size={16} />
            {showForm ? "Hide" : "Set"} My Preferences
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 -mt-8 pb-20">
        {/* Preferences form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-7 mb-8 shadow-md"
          >
            <h3 className="font-bold text-urugo-ink dark:text-white mb-6">Your Preferences</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { label: "University", options: ["Any","University of Rwanda","AUCA","ULK","ALU","CMU Africa"] },
                { label: "Budget Range (RWF/mo)", options: ["Any","Under 30,000","30,000 – 60,000","60,000 – 100,000","100,000+"] },
                { label: "Sleep Schedule", options: ["Any","Early bird","Night owl","Flexible"] },
                { label: "Study Habits", options: ["Any","Quiet study","Study with music","Flexible"] },
                { label: "Cleanliness", options: ["Any","Very clean","Clean","Relaxed"] },
                { label: "Gender Preference", options: ["Any","Female only","Male only"] },
              ].map(({ label, options }) => (
                <div key={label}>
                  <label className="text-xs font-semibold text-urugo-ink/50 dark:text-white/40 uppercase tracking-wide mb-2 block">{label}</label>
                  <select className="w-full rounded-xl border border-urugo-teal-200 dark:border-urugo-dark-border bg-urugo-cloud dark:bg-urugo-dark-bg text-urugo-ink dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-urugo-amber-400">
                    {options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <button className="mt-6 bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-7 py-3 rounded-full transition-colors">
              Find Matches
            </button>
          </motion.div>
        )}

        {/* Filter tabs */}
        <div className="flex items-center justify-between mb-6 mt-4">
          <p className="text-sm text-urugo-ink/60 dark:text-white/60">
            <span className="font-bold text-urugo-ink dark:text-white text-base">{filtered.length}</span> matches found
          </p>
          <div className="flex gap-2">
            {(["all","female","male"] as const).map((g) => (
              <button key={g} onClick={() => setFilter(g)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  filter === g
                    ? "bg-urugo-teal-700 text-white"
                    : "bg-white dark:bg-urugo-dark-surface border border-urugo-teal-100 dark:border-urugo-dark-border text-urugo-ink/70 dark:text-white/60 hover:border-urugo-teal-300"
                }`}>
                {g === "all" ? "All" : g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Matches grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((rm, i) => {
            const SleepIcon = lifestyleIcons[rm.lifestyle.sleepSchedule] ?? Sun;
            const StudyIcon = lifestyleIcons[rm.lifestyle.studyHabits] ?? BookOpen;
            return (
              <motion.div key={rm.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
  <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 bg-urugo-teal-100 dark:bg-urugo-teal-900/30">
    <Avatar src={rm.avatar} alt={rm.name} size="lg" />
  </div>
  <CompatibilityRing value={rm.compatibility} />
</div>

                  {/* Name & details */}
                  <div className="mb-3">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <h3 className="font-bold text-urugo-ink dark:text-white">{rm.name}</h3>
                      {rm.verified && <BadgeCheck size={14} className="text-urugo-teal-700 shrink-0" />}
                    </div>
                    <p className="text-xs text-urugo-ink/50 dark:text-white/50">
                      {rm.university} · Year {rm.yearOfStudy}
                    </p>
                    <p className="text-xs text-urugo-ink/50 dark:text-white/50">{rm.department}</p>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-urugo-ink/70 dark:text-white/70 leading-relaxed mb-4 flex-1 line-clamp-2">
                    {rm.bio}
                  </p>

                  {/* Lifestyle chips */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    <span className="flex items-center gap-1 text-xs bg-urugo-teal-50 dark:bg-urugo-teal-900/20 text-urugo-teal-700 dark:text-urugo-teal-300 px-2 py-1 rounded-full">
                      <SleepIcon size={10} /> {rm.lifestyle.sleepSchedule}
                    </span>
                    <span className="flex items-center gap-1 text-xs bg-urugo-amber-50 dark:bg-urugo-amber-900/20 text-urugo-amber-700 dark:text-urugo-amber-300 px-2 py-1 rounded-full">
                      <StudyIcon size={10} /> {rm.lifestyle.studyHabits}
                    </span>
                    <span className="text-xs bg-urugo-cloud dark:bg-urugo-dark-bg text-urugo-ink/60 dark:text-white/60 px-2 py-1 rounded-full">
                      {rm.lifestyle.cleanliness}
                    </span>
                  </div>

                  {/* Budget */}
                  <p className="text-xs font-semibold text-urugo-ink/60 dark:text-white/50 mb-4">
                    Budget: <span className="text-urugo-teal-700 dark:text-white">{rm.budget.toLocaleString()} RWF/mo</span>
                  </p>

                  <button
  onClick={() =>
    setConnectedIds((prev) => {
      const next = new Set(prev);
      next.has(rm.id) ? next.delete(rm.id) : next.add(rm.id);
      return next;
    })
  }
  className={`w-full flex items-center justify-center gap-2 text-xs font-semibold py-2.5 rounded-full transition-colors ${
    connectedIds.has(rm.id)
      ? "bg-urugo-teal-100 dark:bg-urugo-teal-900/30 text-urugo-teal-700 dark:text-urugo-teal-300"
      : "bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white"
  }`}
>
  <MessageCircle size={13} /> {connectedIds.has(rm.id) ? "Request Sent" : "Connect"}
</button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* How matching works */}
        <div className="mt-16 bg-urugo-cloud dark:bg-urugo-dark-bg rounded-2xl p-8 border border-urugo-teal-100 dark:border-urugo-dark-border">
          <h2 className="text-xl font-bold text-urugo-ink dark:text-white mb-6 text-center">
            How the matching score works
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Budget Fit", weight: "25%" },
              { label: "University Proximity", weight: "20%" },
              { label: "Lifestyle Compatibility", weight: "30%" },
              { label: "Study & Sleep Habits", weight: "25%" },
            ].map(({ label, weight }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-bold text-urugo-teal-700 dark:text-white mb-1">{weight}</p>
                <p className="text-xs text-urugo-ink/60 dark:text-white/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
