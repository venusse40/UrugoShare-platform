"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bell, Users, MessageCircle, Home, BadgeCheck, Star, Settings, CheckCheck } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { notifications as initialNotifications } from "@/data/siteData";
import type { Notification } from "@/data/mockData";

const typeIcons: Record<Notification["type"], React.ElementType> = {
  match: Users,
  message: MessageCircle,
  booking: Home,
  verification: BadgeCheck,
  review: Star,
  system: Settings,
};

const typeColors: Record<Notification["type"], string> = {
  match: "bg-urugo-teal-100 text-urugo-teal-700 dark:bg-urugo-teal-900/30 dark:text-urugo-teal-300",
  message: "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
  booking: "bg-urugo-amber-100 text-urugo-amber-700 dark:bg-urugo-amber-900/20 dark:text-urugo-amber-400",
  verification: "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
  review: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
  system: "bg-urugo-cloud text-urugo-ink/60 dark:bg-urugo-dark-border dark:text-white/50",
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const h = Math.floor(diff / 3600000);
  if (h < 1) return "Just now";
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function NotificationsPage() {
  const [items, setItems] = useState(initialNotifications);

  const markAllRead = () => setItems((p) => p.map((n) => ({ ...n, read: true })));
  const markRead = (id: string) => setItems((p) => p.map((n) => n.id === id ? { ...n, read: true } : n));

  const unread = items.filter((n) => !n.read).length;

  return (
    <main>
      <Navbar />

      <div className="max-w-3xl mx-auto px-5 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-urugo-ink dark:text-white">Notifications</h1>
            {unread > 0 && (
              <p className="text-sm text-urugo-ink/60 dark:text-white/60 mt-0.5">{unread} unread</p>
            )}
          </div>
          {unread > 0 && (
            <button onClick={markAllRead}
              className="flex items-center gap-2 text-sm font-medium text-urugo-amber-600 hover:text-urugo-amber-700 transition-colors">
              <CheckCheck size={16} /> Mark all read
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <Bell size={40} className="mx-auto mb-4 text-urugo-ink/20 dark:text-white/20" />
            <p className="text-urugo-ink/60 dark:text-white/60">No notifications yet</p>
          </div>
        ) : (
          <div className="space-y-2">
            {items.map((n, i) => {
              const Icon = typeIcons[n.type];
              const itemClass = `flex items-start gap-4 p-4 rounded-2xl border transition-colors cursor-pointer ${
                !n.read
                  ? "bg-white dark:bg-urugo-dark-surface border-urugo-teal-200 dark:border-urugo-teal-900/50 shadow-sm"
                  : "bg-urugo-cloud dark:bg-urugo-dark-bg border-transparent hover:border-urugo-teal-100 dark:hover:border-urugo-dark-border"
              }`;
              return (
                <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  {n.href ? (
                    <Link href={n.href} onClick={() => markRead(n.id)} className={itemClass}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${typeColors[n.type]}`}>
                        <Icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-sm font-semibold ${!n.read ? "text-urugo-ink dark:text-white" : "text-urugo-ink/70 dark:text-white/60"}`}>{n.title}</p>
                          <span className="text-xs text-urugo-ink/40 dark:text-white/30 shrink-0">{timeAgo(n.createdAt)}</span>
                        </div>
                        <p className="text-sm text-urugo-ink/60 dark:text-white/60 mt-0.5">{n.message}</p>
                      </div>
                      {!n.read && <div className="w-2 h-2 rounded-full bg-urugo-amber-500 shrink-0 mt-1.5" />}
                    </Link>
                  ) : (
                    <div onClick={() => markRead(n.id)} className={itemClass}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${typeColors[n.type]}`}>
                        <Icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-sm font-semibold ${!n.read ? "text-urugo-ink dark:text-white" : "text-urugo-ink/70 dark:text-white/60"}`}>{n.title}</p>
                          <span className="text-xs text-urugo-ink/40 dark:text-white/30 shrink-0">{timeAgo(n.createdAt)}</span>
                        </div>
                        <p className="text-sm text-urugo-ink/60 dark:text-white/60 mt-0.5">{n.message}</p>
                      </div>
                      {!n.read && <div className="w-2 h-2 rounded-full bg-urugo-amber-500 shrink-0 mt-1.5" />}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
