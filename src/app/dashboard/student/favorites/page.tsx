"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MapPin, Bed, Users, BadgeCheck, Star, Trash2 } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Badge from "@/components/ui/Badge";
import { properties } from "@/data/mockData";

export default function FavoritesPage() {
  const [saved, setSaved] = useState(properties.slice(0, 4));

  const remove = (id: string) => setSaved((p) => p.filter((x) => x.id !== id));

  return (
    <main>
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-urugo-ink dark:text-white">Saved Houses</h1>
            <p className="text-sm text-urugo-ink/60 dark:text-white/60 mt-0.5">{saved.length} properties saved</p>
          </div>
          <Link href="/find-housing"
            className="text-sm font-semibold text-urugo-amber-600 hover:text-urugo-amber-700 transition-colors">
            Browse more →
          </Link>
        </div>

        {saved.length === 0 ? (
          <div className="text-center py-24">
            <Heart size={48} className="mx-auto mb-4 text-urugo-ink/20 dark:text-white/20" />
            <h3 className="text-xl font-bold text-urugo-ink dark:text-white mb-2">No saved houses yet</h3>
            <p className="text-urugo-ink/60 dark:text-white/60 mb-6">Browse listings and tap the heart to save your favourites.</p>
            <Link href="/find-housing"
              className="inline-flex items-center gap-2 bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
              Find Housing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {saved.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <div className="group bg-white dark:bg-urugo-dark-surface rounded-2xl overflow-hidden border border-urugo-teal-100 dark:border-urugo-dark-border hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col h-full">
                  <div className="relative h-44 overflow-hidden">
                    <Image src={p.images[0]} alt={p.title} fill sizes="(max-width:640px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    {p.verified && (
                      <div className="absolute top-3 left-3">
                        <Badge variant="olive" size="sm"><BadgeCheck size={11} /> Verified</Badge>
                      </div>
                    )}
                    <button onClick={() => remove(p.id)} aria-label="Remove from saved"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-urugo-dark-surface/90 flex items-center justify-center hover:bg-red-50 transition-colors">
                      <Trash2 size={13} className="text-red-500" />
                    </button>
                    <span className="absolute bottom-3 left-3 bg-white/95 dark:bg-urugo-dark-surface/95 text-urugo-teal-700 dark:text-white text-xs font-bold px-2.5 py-1 rounded-full">
                      {p.monthlyRent.toLocaleString()} RWF/mo
                    </span>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-bold text-urugo-ink dark:text-white text-sm leading-snug mb-1 line-clamp-2">{p.title}</h3>
                    <div className="flex items-center gap-1 text-xs text-urugo-ink/50 dark:text-white/50 mb-3">
                      <MapPin size={11} /> {p.sector}, {p.district}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-urugo-ink/60 dark:text-white/60 mb-4">
                      <span className="flex items-center gap-1"><Bed size={12} /> {p.rooms}</span>
                      {p.roommatesNeeded > 0 && <span className="flex items-center gap-1"><Users size={12} /> {p.roommatesNeeded} needed</span>}
                      <span className="flex items-center gap-1 ml-auto"><Star size={12} className="fill-urugo-amber-500 text-urugo-amber-500" /> {p.rating}</span>
                    </div>
                    <Link href={`/properties/${p.id}`}
                      className="mt-auto block text-center bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white text-xs font-semibold py-2.5 rounded-full transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
