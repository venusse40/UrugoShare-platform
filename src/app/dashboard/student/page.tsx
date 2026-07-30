"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Home, Users, Heart, Bell, MessageCircle, BadgeCheck,
  Search, Calculator, Star, TrendingUp, ChevronRight, Clock,
} from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { properties } from "@/data/mockData";
import { notifications } from "@/data/siteData";
import { roommates } from "@/data/roommatesData";

const navItems = [
  { href: "/dashboard/student", label: "Overview", icon: Home },
  { href: "/find-housing", label: "Find Housing", icon: Search },
  { href: "/roommate-matching", label: "Roommate Matching", icon: Users },
  { href: "/dashboard/student/favorites", label: "Saved Houses", icon: Heart },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/cost-splitting", label: "Cost Splitting", icon: Calculator },
];

const recentActivity = [
  { text: "You saved Modern 3-Bedroom Apartment near UR Huye", time: "2 hrs ago", icon: Heart },
  { text: "New roommate match: Aline Mukeshimana (96%)", time: "4 hrs ago", icon: Users },
  { text: "Your student ID verification was approved", time: "1 day ago", icon: BadgeCheck },
  { text: "Jean-Pierre replied to your message", time: "2 days ago", icon: MessageCircle },
];

export default function StudentDashboardPage() {
  const savedProperties = properties.slice(0, 3);
  const topMatches = roommates.slice(0, 3);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <main>
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:flex flex-col gap-1 w-56 shrink-0">
            <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5 mb-4">
              <Avatar alt="Student User" size="xl" className="mx-auto mb-3" />
              <p className="text-center font-bold text-urugo-ink dark:text-white text-sm">Venusse Oganze</p>
              <p className="text-center text-xs text-urugo-ink/50 dark:text-white/50 mb-3">Computer Science · ALU</p>
              <div className="flex items-center justify-center gap-1.5">
                <BadgeCheck size={14} className="text-urugo-teal-700" />
                <span className="text-xs font-semibold text-urugo-teal-700 dark:text-urugo-teal-300">Verified Student</span>
              </div>
            </div>

            <nav className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-2">
              {navItems.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-urugo-ink/70 dark:text-white/60 hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-bg hover:text-urugo-ink dark:hover:text-white transition-colors">
                  <Icon size={16} className="shrink-0" />
                  <span>{label}</span>
                  {label === "Notifications" && unread > 0 && (
                    <span className="ml-auto w-5 h-5 rounded-full bg-urugo-amber-500 text-white text-xs font-bold flex items-center justify-center">
                      {unread}
                    </span>
                  )}
                </Link>
              ))}
            </nav>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Welcome */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="bg-urugo-teal-700 dark:bg-urugo-teal-900 rounded-2xl p-6 text-white">
              <p className="text-white/60 text-sm mb-1">Good morning 👋</p>
              <h1 className="text-2xl font-bold mb-1">Welcome back, Venusse</h1>
              <p className="text-white/70 text-sm">You have {unread} unread notifications and 2 new roommate matches.</p>
              <div className="flex flex-wrap gap-3 mt-5">
                <Link href="/find-housing"
                  className="flex items-center gap-2 bg-white text-urugo-teal-900 hover:bg-urugo-amber-50 font-semibold px-5 py-2.5 rounded-full text-sm transition-colors">
                  <Search size={15} /> Find Housing
                </Link>
                <Link href="/roommate-matching"
                  className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors">
                  <Users size={15} /> View Matches
                </Link>
              </div>
            </motion.div>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Saved Listings", value: "3", icon: Heart, color: "text-red-500" },
                { label: "Roommate Matches", value: "4", icon: Users, color: "text-urugo-teal-700" },
                { label: "Messages", value: "2", icon: MessageCircle, color: "text-urugo-amber-600" },
                { label: "Profile Views", value: "12", icon: TrendingUp, color: "text-green-600" },
              ].map(({ label, value, icon: Icon, color }, i) => (
                <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
                  <Icon size={20} className={`${color} mb-3`} />
                  <p className="text-2xl font-bold text-urugo-ink dark:text-white">{value}</p>
                  <p className="text-xs text-urugo-ink/50 dark:text-white/50">{label}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Saved properties */}
              <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-urugo-ink dark:text-white">Saved Houses</h2>
                  <Link href="/dashboard/student/favorites" className="text-xs text-urugo-amber-600 hover:underline flex items-center gap-1">
                    View all <ChevronRight size={12} />
                  </Link>
                </div>
                <div className="space-y-3">
                  {savedProperties.map((p) => (
                    <Link key={p.id} href={`/properties/${p.id}`}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-urugo-cloud dark:hover:bg-urugo-dark-bg transition-colors">
                      <div className="w-12 h-12 rounded-xl bg-urugo-teal-100 dark:bg-urugo-teal-900/20 overflow-hidden shrink-0">
                        <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-urugo-ink dark:text-white truncate">{p.title}</p>
                        <p className="text-xs text-urugo-ink/50 dark:text-white/50">{p.district} · {p.monthlyRent.toLocaleString()} RWF/mo</p>
                      </div>
                      {p.verified && <BadgeCheck size={14} className="text-urugo-teal-700 shrink-0" />}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Top roommate matches */}
              <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-urugo-ink dark:text-white">Top Matches</h2>
                  <Link href="/roommate-matching" className="text-xs text-urugo-amber-600 hover:underline flex items-center gap-1">
                    View all <ChevronRight size={12} />
                  </Link>
                </div>
                <div className="space-y-3">
                  {topMatches.map((rm) => (
                    <div key={rm.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-urugo-cloud dark:hover:bg-urugo-dark-bg transition-colors">
                      <Avatar src={rm.avatar} alt={rm.name} size="md" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-urugo-ink dark:text-white truncate">{rm.name}</p>
                        <p className="text-xs text-urugo-ink/50 dark:text-white/50">{rm.university}</p>
                      </div>
                      <span className="text-sm font-bold text-urugo-teal-700 dark:text-white shrink-0">
                        {rm.compatibility}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Verification status */}
            <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center shrink-0">
                  <BadgeCheck size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-urugo-ink dark:text-white text-sm">Student Verified</p>
                  <p className="text-xs text-urugo-ink/60 dark:text-white/60">Your student ID was verified on 24 Nov 2024. You have full platform access.</p>
                </div>
                <Badge variant="success" className="ml-auto shrink-0">Verified</Badge>
              </div>
            </div>

            {/* Recent activity */}
            <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
              <h2 className="font-bold text-urugo-ink dark:text-white mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map(({ text, time, icon: Icon }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-urugo-teal-50 dark:bg-urugo-teal-900/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={14} className="text-urugo-teal-700" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-urugo-ink dark:text-white">{text}</p>
                      <p className="text-xs text-urugo-ink/40 dark:text-white/40 flex items-center gap-1 mt-0.5">
                        <Clock size={10} /> {time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
