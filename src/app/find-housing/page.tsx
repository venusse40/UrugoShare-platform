"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Bed,
  Bath,
  Users,
  BadgeCheck,
  Star,
  Heart,
  X,
  ChevronDown,
} from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Badge from "@/components/ui/Badge";
import { properties } from "@/data/mockData";
import type { HousingType, Gender } from "@/data/mockData";

const universities = [
  "All Universities",
  "University of Rwanda",
  "AUCA",
  "ULK",
  "ALU",
  "CMU Africa",
  "KIM",
];

const districts = [
  "All Districts",
  "Gasabo",
  "Kicukiro",
  "Nyarugenge",
  "Huye",
  "Musanze",
];

const housingTypeLabels: Record<HousingType, string> = {
  apartment: "Apartment",
  bungalow: "Bungalow",
  ghetto: "Ghetto (Ibipangu)",
};

const genderLabels: Record<Gender, string> = {
  male: "Male only",
  female: "Female only",
  mixed: "Mixed / Any",
};

export default function FindHousingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<HousingType | "all">("all");
  const [selectedUniversity, setSelectedUniversity] = useState("All Universities");
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");
  const [maxBudget, setMaxBudget] = useState(300000);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedGender, setSelectedGender] = useState<Gender | "all">("all");
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (
        searchQuery &&
        !p.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.district.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.sector.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      if (selectedType !== "all" && p.type !== selectedType) return false;
      if (
        selectedUniversity !== "All Universities" &&
        p.nearUniversity !== selectedUniversity
      )
        return false;
      if (
        selectedDistrict !== "All Districts" &&
        p.district !== selectedDistrict
      )
        return false;
      if (p.monthlyRent > maxBudget) return false;
      if (verifiedOnly && !p.verified) return false;
      if (selectedGender !== "all" && p.genderPreference !== selectedGender)
        return false;
      return true;
    });
  }, [
    searchQuery,
    selectedType,
    selectedUniversity,
    selectedDistrict,
    maxBudget,
    verifiedOnly,
    selectedGender,
  ]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const resetFilters = () => {
    setSelectedType("all");
    setSelectedUniversity("All Universities");
    setSelectedDistrict("All Districts");
    setMaxBudget(300000);
    setVerifiedOnly(false);
    setSelectedGender("all");
    setSearchQuery("");
  };

  const activeFilterCount = [
    selectedType !== "all",
    selectedUniversity !== "All Universities",
    selectedDistrict !== "All Districts",
    maxBudget < 300000,
    verifiedOnly,
    selectedGender !== "all",
  ].filter(Boolean).length;

  return (
    <main>
      <Navbar />

      {/* Header */}
      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-20">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Find your next home
          </h1>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Verified listings across Rwanda — no brokers, no scams.
          </p>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto flex gap-2">
            <div className="flex-1 relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-urugo-ink/40 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by area, university or district…"
                className="w-full bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white placeholder:text-urugo-ink/40 dark:placeholder:text-white/30 rounded-full pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-urugo-amber-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-urugo-ink/40 hover:text-urugo-ink dark:text-white/40 dark:hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <button
              onClick={() => setFiltersOpen((p) => !p)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full px-5 py-3.5 text-sm font-semibold transition-colors shrink-0"
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-urugo-amber-500 text-white text-xs font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 -mt-6 pb-20">
        {/* Filter panel */}
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-6 mb-6 shadow-md"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-urugo-ink dark:text-white">
                Filters
                {activeFilterCount > 0 && (
                  <span className="ml-2 text-sm font-normal text-urugo-ink/50 dark:text-white/50">
                    {activeFilterCount} active
                  </span>
                )}
              </h3>
              <button
                onClick={resetFilters}
                className="text-sm text-urugo-amber-600 hover:text-urugo-amber-700 font-medium"
              >
                Reset all
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Housing type */}
              <div>
                <label className="text-xs font-semibold text-urugo-ink/60 dark:text-white/50 uppercase tracking-wide mb-2 block">
                  Housing Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {(["all", "apartment", "bungalow", "ghetto"] as const).map(
                    (t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedType(t)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          selectedType === t
                            ? "bg-urugo-teal-700 border-urugo-teal-700 text-white"
                            : "border-urugo-teal-200 dark:border-urugo-dark-border text-urugo-ink/70 dark:text-white/60 hover:border-urugo-teal-400"
                        }`}
                      >
                        {t === "all"
                          ? "All"
                          : housingTypeLabels[t as HousingType]}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* University */}
              <div>
                <label className="text-xs font-semibold text-urugo-ink/60 dark:text-white/50 uppercase tracking-wide mb-2 block">
                  Near University
                </label>
                <div className="relative">
                  <select
                    value={selectedUniversity}
                    onChange={(e) => setSelectedUniversity(e.target.value)}
                    className="w-full appearance-none bg-urugo-cloud dark:bg-urugo-dark-bg border border-urugo-teal-200 dark:border-urugo-dark-border rounded-xl px-4 pr-9 py-2.5 text-sm text-urugo-ink dark:text-white focus:outline-none focus:ring-2 focus:ring-urugo-amber-400"
                  >
                    {universities.map((u) => (
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-urugo-ink/40 pointer-events-none"
                  />
                </div>
              </div>

              {/* District */}
              <div>
                <label className="text-xs font-semibold text-urugo-ink/60 dark:text-white/50 uppercase tracking-wide mb-2 block">
                  District
                </label>
                <div className="relative">
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full appearance-none bg-urugo-cloud dark:bg-urugo-dark-bg border border-urugo-teal-200 dark:border-urugo-dark-border rounded-xl px-4 pr-9 py-2.5 text-sm text-urugo-ink dark:text-white focus:outline-none focus:ring-2 focus:ring-urugo-amber-400"
                  >
                    {districts.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-urugo-ink/40 pointer-events-none"
                  />
                </div>
              </div>

              {/* Gender preference */}
              <div>
                <label className="text-xs font-semibold text-urugo-ink/60 dark:text-white/50 uppercase tracking-wide mb-2 block">
                  Gender Preference
                </label>
                <div className="flex flex-wrap gap-2">
                  {(["all", "female", "male", "mixed"] as const).map((g) => (
                    <button
                      key={g}
                      onClick={() => setSelectedGender(g)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        selectedGender === g
                          ? "bg-urugo-teal-700 border-urugo-teal-700 text-white"
                          : "border-urugo-teal-200 dark:border-urugo-dark-border text-urugo-ink/70 dark:text-white/60 hover:border-urugo-teal-400"
                      }`}
                    >
                      {g === "all" ? "Any" : genderLabels[g as Gender]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Budget slider */}
            <div className="mt-5 pt-5 border-t border-urugo-teal-100 dark:border-urugo-dark-border">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-urugo-ink/60 dark:text-white/50 uppercase tracking-wide">
                  Max Monthly Rent
                </label>
                <span className="text-sm font-bold text-urugo-teal-700 dark:text-white">
                  {maxBudget.toLocaleString()} RWF
                </span>
              </div>
              <input
                type="range"
                min={20000}
                max={300000}
                step={5000}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-urugo-teal-700"
              />
              <div className="flex justify-between text-xs text-urugo-ink/40 dark:text-white/30 mt-1">
                <span>20,000 RWF</span>
                <span>300,000 RWF</span>
              </div>
            </div>

            {/* Verified toggle */}
            <div className="mt-4 flex items-center gap-3">
              <button
                role="switch"
                aria-checked={verifiedOnly}
                onClick={() => setVerifiedOnly((p) => !p)}
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  verifiedOnly
                    ? "bg-urugo-teal-700"
                    : "bg-urugo-teal-200 dark:bg-urugo-dark-border"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    verifiedOnly ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
              <span className="text-sm text-urugo-ink dark:text-white font-medium">
                Verified listings only
              </span>
            </div>
          </motion.div>
        )}

        {/* Results header */}
        <div className="flex items-center justify-between mb-6 mt-4">
          <p className="text-urugo-ink/70 dark:text-white/60 text-sm">
            <span className="font-bold text-urugo-ink dark:text-white text-base">
              {filtered.length}
            </span>{" "}
            {filtered.length === 1 ? "property" : "properties"} found
          </p>
        </div>

        {/* Property grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🏠</p>
            <h3 className="text-xl font-bold text-urugo-ink dark:text-white mb-2">
              No properties found
            </h3>
            <p className="text-urugo-ink/60 dark:text-white/60 mb-6">
              Try adjusting your filters or search term.
            </p>
            <button
              onClick={resetFilters}
              className="bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property, i) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <div className="group bg-white dark:bg-urugo-dark-surface rounded-2xl overflow-hidden border border-urugo-teal-100 dark:border-urugo-dark-border hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col h-full">
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={property.images[0]}
                      alt={property.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      {property.verified && (
                        <Badge variant="olive" size="sm">
                          <BadgeCheck size={11} /> Verified
                        </Badge>
                      )}
                      {property.featured && (
                        <Badge variant="gold" size="sm">
                          Featured
                        </Badge>
                      )}
                    </div>

                    {/* Save button */}
                    <button
                      onClick={() => toggleSave(property.id)}
                      aria-label="Save listing"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-urugo-dark-surface/90 flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <Heart
                        size={15}
                        className={
                          savedIds.has(property.id)
                            ? "fill-red-500 text-red-500"
                            : "text-urugo-ink/50 dark:text-white/50"
                        }
                      />
                    </button>

                    {/* Price */}
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-white/95 dark:bg-urugo-dark-surface/95 text-urugo-teal-700 dark:text-white text-xs font-bold px-2.5 py-1 rounded-full">
                        {property.monthlyRent.toLocaleString()} RWF/mo
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-urugo-ink dark:text-white text-sm leading-snug flex-1">
                        {property.title}
                      </h3>
                      <span className="flex items-center gap-1 text-xs text-urugo-amber-600 font-semibold shrink-0">
                        <Star size={12} className="fill-urugo-amber-500 text-urugo-amber-500" />
                        {property.rating}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-urugo-ink/50 dark:text-white/50 mb-3">
                      <MapPin size={12} />
                      <span>
                        {property.sector}, {property.district}
                      </span>
                    </div>

                    <p className="text-xs text-urugo-ink/60 dark:text-white/60 leading-relaxed mb-4 flex-1 line-clamp-2">
                      {property.description}
                    </p>

                    {/* Specs */}
                    <div className="flex items-center gap-4 text-xs text-urugo-ink/60 dark:text-white/60 mb-4 border-t border-urugo-teal-50 dark:border-urugo-dark-border pt-3">
                      <span className="flex items-center gap-1">
                        <Bed size={13} /> {property.rooms} rooms
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath size={13} /> {property.bathrooms} bath
                      </span>
                      {property.roommatesNeeded > 0 && (
                        <span className="flex items-center gap-1">
                          <Users size={13} /> {property.roommatesNeeded} needed
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/properties/${property.id}`}
                      className="block w-full text-center bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white text-xs font-semibold py-2.5 rounded-full transition-colors"
                    >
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
