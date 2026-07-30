"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Bed,
  Bath,
  Users,
  BadgeCheck,
  Star,
  Heart,
  Share2,
  ArrowLeft,
  Wifi,
  Droplets,
  Zap,
  Shield,
  Car,
  ChefHat,
  MessageCircle,
  CheckCircle,
} from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import { properties } from "@/data/mockData";

const amenityIcons: Record<string, React.ElementType> = {
  WiFi: Wifi,
  Water: Droplets,
  Electricity: Zap,
  Security: Shield,
  Parking: Car,
  Kitchen: ChefHat,
  "Shared Kitchen": ChefHat,
  "Private Bathroom": Bath,
  "Backup Generator": Zap,
};

export default function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const property = properties.find((p) => p.id === id);

  const [saved, setSaved] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  if (!property) notFound();

  return (
    <main>
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-urugo-ink/50 dark:text-white/50 mb-6">
          <Link href="/find-housing" className="hover:text-urugo-amber-600 transition-colors flex items-center gap-1">
            <ArrowLeft size={14} /> Find Housing
          </Link>
          <span>/</span>
          <span className="text-urugo-ink dark:text-white truncate">{property.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: images + details */}
          <div className="lg:col-span-2">
            {/* Image gallery */}
            <div className="rounded-2xl overflow-hidden mb-3 relative">
              <div className="relative aspect-video">
                <Image
                  src={property.images[activeImage] ?? property.images[0]}
                  alt={property.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {property.verified && (
                    <Badge variant="olive">
                      <BadgeCheck size={12} /> Verified
                    </Badge>
                  )}
                  {property.featured && (
                    <Badge variant="gold">Featured</Badge>
                  )}
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={() => setSaved((p) => !p)}
                    className="w-9 h-9 rounded-full bg-white/90 dark:bg-urugo-dark-surface/90 flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Save property"
                  >
                    <Heart size={16} className={saved ? "fill-red-500 text-red-500" : "text-urugo-ink/60"} />
                  </button>
                  <button className="w-9 h-9 rounded-full bg-white/90 dark:bg-urugo-dark-surface/90 flex items-center justify-center hover:scale-110 transition-transform">
                    <Share2 size={16} className="text-urugo-ink/60 dark:text-white/60" />
                  </button>
                </div>
              </div>

              {/* Thumbnails */}
              {property.images.length > 1 && (
                <div className="flex gap-2 mt-2">
                  {property.images.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 transition-colors ${
                        i === activeImage
                          ? "border-urugo-teal-700"
                          : "border-transparent"
                      }`}
                    >
                      <Image src={src} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & meta */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-start justify-between gap-4 mb-2">
                <h1 className="text-2xl md:text-3xl font-bold text-urugo-ink dark:text-white leading-tight">
                  {property.title}
                </h1>
                <div className="shrink-0 text-right">
                  <p className="text-2xl font-bold text-urugo-teal-700 dark:text-white">
                    {property.monthlyRent.toLocaleString()}
                    <span className="text-sm font-normal text-urugo-ink/50 dark:text-white/50"> RWF/mo</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-urugo-ink/60 dark:text-white/60 mb-6">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} /> {property.sector}, {property.district}
                </span>
                <span className="flex items-center gap-1.5">
                  <Star size={14} className="fill-urugo-amber-500 text-urugo-amber-500" />
                  {property.rating} ({property.reviewCount} reviews)
                </span>
                <span className="capitalize bg-urugo-teal-50 dark:bg-urugo-teal-900/20 text-urugo-teal-700 dark:text-urugo-teal-300 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {property.type}
                </span>
              </div>

              {/* Quick specs */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Bed, label: "Bedrooms", value: property.rooms },
                  { icon: Bath, label: "Bathrooms", value: property.bathrooms },
                  { icon: Users, label: "Roommates needed", value: property.roommatesNeeded || "Solo" },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="bg-urugo-cloud dark:bg-urugo-dark-bg rounded-xl p-4 text-center"
                  >
                    <Icon size={20} className="mx-auto mb-2 text-urugo-teal-700" />
                    <p className="text-xl font-bold text-urugo-ink dark:text-white">{value}</p>
                    <p className="text-xs text-urugo-ink/50 dark:text-white/50">{label}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-lg font-bold text-urugo-ink dark:text-white mb-3">About this property</h2>
                <p className="text-urugo-ink/70 dark:text-white/70 leading-relaxed">{property.description}</p>
              </div>

              {/* Amenities */}
              <div className="mb-8">
                <h2 className="text-lg font-bold text-urugo-ink dark:text-white mb-4">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity] ?? CheckCircle;
                    return (
                      <div
                        key={amenity}
                        className="flex items-center gap-2.5 bg-urugo-cloud dark:bg-urugo-dark-bg rounded-xl px-4 py-3"
                      >
                        <Icon size={16} className="text-urugo-teal-700 shrink-0" />
                        <span className="text-sm text-urugo-ink dark:text-white">{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Near university */}
              <div className="bg-urugo-amber-50 dark:bg-urugo-amber-900/10 border border-urugo-amber-200 dark:border-urugo-amber-900/30 rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-urugo-amber-100 dark:bg-urugo-amber-900/20 flex items-center justify-center">
                    <BadgeCheck size={18} className="text-urugo-amber-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-urugo-ink dark:text-white text-sm">
                      Near {property.nearUniversity}
                    </p>
                    <p className="text-xs text-urugo-ink/60 dark:text-white/60">
                      Gender preference: {property.genderPreference === "mixed" ? "Mixed / Any" : `${property.genderPreference} only`}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: booking card */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-5">
              {/* Landlord card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-6"
              >
                <h3 className="font-bold text-urugo-ink dark:text-white mb-4">Listed by</h3>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar alt={property.landlord.name} size="lg" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-urugo-ink dark:text-white text-sm">
                        {property.landlord.name}
                      </p>
                      {property.landlord.verified && (
                        <BadgeCheck size={14} className="text-urugo-teal-700" />
                      )}
                    </div>
                    <p className="text-xs text-urugo-ink/50 dark:text-white/50">
                      Landlord · {property.landlord.reviewCount} reviews
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star size={12} className="fill-urugo-amber-500 text-urugo-amber-500" />
                      <span className="text-xs font-semibold text-urugo-ink dark:text-white">
                        {property.landlord.rating}
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/messages"
                  className="flex items-center justify-center gap-2 w-full bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold py-3 rounded-full transition-colors mb-3"
                >
                  <MessageCircle size={16} />
                  Message Landlord
                </Link>

                <Link
                  href="/get-started"
                  className="flex items-center justify-center gap-2 w-full border border-urugo-teal-300 dark:border-urugo-dark-border text-urugo-ink dark:text-white font-semibold py-3 rounded-full hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-bg transition-colors"
                >
                  Request Viewing
                </Link>
              </motion.div>

              {/* Cost splitting teaser */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-urugo-cloud dark:bg-urugo-dark-bg rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5"
              >
                <h4 className="font-bold text-urugo-ink dark:text-white text-sm mb-3">
                  Split the cost
                </h4>
                <p className="text-xs text-urugo-ink/60 dark:text-white/60 mb-3">
                  With {property.roommatesNeeded > 0 ? property.roommatesNeeded + 1 : 1} people, each person pays:
                </p>
                <p className="text-2xl font-bold text-urugo-teal-700 dark:text-white mb-1">
                  {Math.round(
                    property.monthlyRent /
                      Math.max(property.roommatesNeeded + 1, 1)
                  ).toLocaleString()}{" "}
                  <span className="text-sm font-normal text-urugo-ink/50 dark:text-white/50">RWF/mo</span>
                </p>
                <Link
                  href="/cost-splitting"
                  className="text-xs font-semibold text-urugo-amber-600 hover:text-urugo-amber-700 transition-colors"
                >
                  Open full calculator →
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
