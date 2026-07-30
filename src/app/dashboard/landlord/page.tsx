"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Home, Plus, MessageCircle, Bell, Star, BadgeCheck,
  TrendingUp, Users, Eye, ChevronRight, Clock, BarChart3,
} from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { properties } from "@/data/mockData";
import { notifications } from "@/data/siteData";

const navItems = [
  { href: "/dashboard/landlord", label: "Overview", icon: Home },
  { href: "/list-property", label: "Add Listing", icon: Plus },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/landlord/analytics", label: "Analytics", icon: BarChart3 },
];

const bookingRequests = [
  { student: "Aline Mukeshimana", property: "Modern 3-Bedroom Apartment near UR Huye", date: "Nov 27, 2024", status: "pending" },
  { student: "Blessed Nshimiyimana", property: "Cozy Bungalow near AUCA Gisozi", date: "Nov 26, 2024", status: "approved" },
  { student: "Divine Uwase", property: "Modern 3-Bedroom Apartment near UR Huye", date: "Nov 25, 2024", status: "pending" },
];

const statusStyles: Record<string, string> = {
  pending: "bg-urugo-amber-100 text-urugo-amber-700 dark:bg-urugo-amber-900/20 dark:text-urugo-amber-400",
  approved: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
  declined: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
};

export default function LandlordDashboardPage() {
  const myListings = properties.slice(0, 3);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <main>
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:flex flex-col gap-1 w-56 shrink-0">
            <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5 mb-4">
              <Avatar alt="Jean-Pierre Habimana" size="xl" className="mx-auto mb-3" />
              <p className="text-center font-bold text-urugo-ink dark:text-white text-sm">Jean-Pierre Habimana</p>
              <p className="text-center text-xs text-urugo-ink/50 dark:text-white/50 mb-3">Landlord · Gasabo</p>
              <div className="flex items-center justify-center gap-1.5">
                <BadgeCheck size={14} className="text-urugo-amber-600" />
                <span className="text-xs font-semibold text-urugo-amber-600">Verified Landlord</span>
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

          {/* Main */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Welcome banner */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="bg-urugo-teal-700 dark:bg-urugo-teal-900 rounded-2xl p-6 text-white">
              <p className="text-white/60 text-sm mb-1">Landlord Dashboard</p>
              <h1 className="text-2xl font-bold mb-1">Good morning, Jean-Pierre</h1>
              <p className="text-white/70 text-sm">You have {bookingRequests.filter(b => b.status === "pending").length} pending booking requests and {unread} unread messages.</p>
              <div className="flex flex-wrap gap-3 mt-5">
                <Link href="/list-property"
                  className="flex items-center gap-2 bg-white text-urugo-teal-900 hover:bg-urugo-amber-50 font-semibold px-5 py-2.5 rounded-full text-sm transition-colors">
                  <Plus size={15} /> Add Listing
                </Link>
                <Link href="/messages"
                  className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors">
                  <MessageCircle size={15} /> View Messages
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Active Listings", value: "3", icon: Home, color: "text-urugo-teal-700" },
                { label: "Total Views", value: "248", icon: Eye, color: "text-blue-500" },
                { label: "Booking Requests", value: "3", icon: Users, color: "text-urugo-amber-600" },
                { label: "Avg. Rating", value: "4.8", icon: Star, color: "text-urugo-amber-500" },
              ].map(({ label, value, icon: Icon, color }, i) => (
                <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
                  <Icon size={20} className={`${color} mb-3`} />
                  <p className="text-2xl font-bold text-urugo-ink dark:text-white">{value}</p>
                  <p className="text-xs text-urugo-ink/50 dark:text-white/50">{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Booking requests */}
            <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-urugo-ink dark:text-white">Booking Requests</h2>
                <span className="text-xs text-urugo-ink/50 dark:text-white/40">{bookingRequests.length} total</span>
              </div>
              <div className="space-y-3">
                {bookingRequests.map(({ student, property, date, status }, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-urugo-cloud dark:hover:bg-urugo-dark-bg transition-colors">
                    <Avatar alt={student} size="md" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-urugo-ink dark:text-white truncate">{student}</p>
                      <p className="text-xs text-urugo-ink/50 dark:text-white/50 truncate">{property}</p>
                      <p className="text-xs text-urugo-ink/40 dark:text-white/40 flex items-center gap-1 mt-0.5">
                        <Clock size={10} /> {date}
                      </p>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize shrink-0 ${statusStyles[status]}`}>
                      {status}
                    </span>
                    {status === "pending" && (
                      <div className="flex gap-2 shrink-0">
                        <button className="text-xs font-semibold text-green-700 bg-green-50 dark:bg-green-900/10 hover:bg-green-100 px-3 py-1.5 rounded-full transition-colors">
                          Approve
                        </button>
                        <button className="text-xs font-semibold text-red-600 bg-red-50 dark:bg-red-900/10 hover:bg-red-100 px-3 py-1.5 rounded-full transition-colors">
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* My listings */}
            <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-urugo-ink dark:text-white">My Listings</h2>
                <Link href="/list-property" className="text-xs text-urugo-amber-600 hover:underline flex items-center gap-1">
                  Add new <ChevronRight size={12} />
                </Link>
              </div>
              <div className="space-y-3">
                {myListings.map((p) => (
                  <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-urugo-cloud dark:hover:bg-urugo-dark-bg transition-colors">
                    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                      <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-urugo-ink dark:text-white truncate">{p.title}</p>
                      <p className="text-xs text-urugo-ink/50 dark:text-white/50">{p.district} · {p.monthlyRent.toLocaleString()} RWF/mo</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="flex items-center gap-1 text-xs text-urugo-ink/50 dark:text-white/50">
                          <Eye size={10} /> {p.reviewCount * 8} views
                        </span>
                        <span className="flex items-center gap-1 text-xs text-urugo-amber-600">
                          <Star size={10} className="fill-urugo-amber-500" /> {p.rating}
                        </span>
                      </div>
                    </div>
                    <Badge variant={p.verified ? "default" : "warning"} size="sm">
                      {p.verified ? "Verified" : "Pending"}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification */}
            <div className="bg-urugo-amber-50 dark:bg-urugo-amber-900/10 border border-urugo-amber-200 dark:border-urugo-amber-900/30 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-urugo-amber-100 dark:bg-urugo-amber-900/20 flex items-center justify-center shrink-0">
                  <BadgeCheck size={20} className="text-urugo-amber-600" />
                </div>
                <div>
                  <p className="font-semibold text-urugo-ink dark:text-white text-sm">Landlord Verified</p>
                  <p className="text-xs text-urugo-ink/60 dark:text-white/60">NID and UPI verified on 10 Nov 2024. Your listings are trusted by students.</p>
                </div>
                <Badge variant="gold" className="ml-auto shrink-0">Verified</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
