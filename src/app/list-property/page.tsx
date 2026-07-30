"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Home, Upload, ChevronRight, ChevronLeft, CheckCircle } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

const steps = ["Property Info", "Details & Amenities", "Verification", "Review"];

const amenityOptions = [
  "WiFi", "Water", "Electricity", "Security", "Parking", "Kitchen",
  "Shared Kitchen", "Private Bathroom", "Backup Generator", "Garden",
  "Gym", "Laundry", "Air Conditioning",
];

const universities = [
  "University of Rwanda", "AUCA", "ULK", "ALU", "CMU Africa", "KIM", "Other",
];

export default function ListPropertyPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [form, setForm] = useState({
    title: "", type: "apartment", district: "", sector: "",
    nearUniversity: universities[0], monthlyRent: "",
    rooms: "", bathrooms: "", roommatesNeeded: "",
    genderPreference: "mixed", description: "",
    nationalId: "", upiNumber: "", ownerName: "",
  });

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));
  const toggleAmenity = (a: string) =>
    setSelectedAmenities((p) =>
      p.includes(a) ? p.filter((x) => x !== a) : [...p, a]
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main>
        <Navbar />
        <div className="min-h-[70vh] flex items-center justify-center px-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-urugo-ink dark:text-white mb-3">
              Listing Submitted!
            </h1>
            <p className="text-urugo-ink/60 dark:text-white/60 mb-8">
              Your property is under review. We verify all listings within
              2–3 business days. You'll receive an email once approved.
            </p>
            <a
              href="/find-housing"
              className="inline-flex items-center gap-2 bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              <Home size={16} /> Browse Listings
            </a>
          </motion.div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-20">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <BadgeCheck size={13} /> Verified landlords only
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            List your property
          </h1>
          <p className="text-white/70 text-lg">
            Reach thousands of verified students. Zero vacancy, zero hassle.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-5 -mt-6 pb-20">
        {/* Step indicator */}
        <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold shrink-0 transition-colors ${
                  i < step ? "bg-urugo-teal-700 text-white"
                  : i === step ? "bg-urugo-amber-500 text-white"
                  : "bg-urugo-teal-100 dark:bg-urugo-dark-border text-urugo-ink/40 dark:text-white/30"
                }`}>
                  {i < step ? <CheckCircle size={16} /> : i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${
                  i === step ? "text-urugo-ink dark:text-white" : "text-urugo-ink/40 dark:text-white/30"
                }`}>{s}</span>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 transition-colors ${
                    i < step ? "bg-urugo-teal-700" : "bg-urugo-teal-100 dark:bg-urugo-dark-border"
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-8 shadow-sm">

            {/* Step 0 – Property Info */}
            {step === 0 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                <h2 className="text-xl font-bold text-urugo-ink dark:text-white mb-6">Property Information</h2>

                <Input label="Listing Title" placeholder="e.g. Modern 3-bedroom apartment near UR Huye"
                  value={form.title} onChange={(e) => update("title", e.target.value)} required />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-urugo-ink dark:text-white">Housing Type</label>
                    <select value={form.type} onChange={(e) => update("type", e.target.value)}
                      className="rounded-xl border border-urugo-teal-200 dark:border-urugo-dark-border bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-urugo-amber-400">
                      <option value="apartment">Apartment</option>
                      <option value="bungalow">Residential Bungalow</option>
                      <option value="ghetto">Ghetto (Ibipangu)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-urugo-ink dark:text-white">Near University</label>
                    <select value={form.nearUniversity} onChange={(e) => update("nearUniversity", e.target.value)}
                      className="rounded-xl border border-urugo-teal-200 dark:border-urugo-dark-border bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-urugo-amber-400">
                      {universities.map((u) => <option key={u}>{u}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="District" placeholder="e.g. Gasabo" value={form.district}
                    onChange={(e) => update("district", e.target.value)} required />
                  <Input label="Sector" placeholder="e.g. Kimironko" value={form.sector}
                    onChange={(e) => update("sector", e.target.value)} required />
                </div>

                <Input label="Monthly Rent (RWF)" type="number" placeholder="e.g. 120000"
                  value={form.monthlyRent} onChange={(e) => update("monthlyRent", e.target.value)} required />

                <Textarea label="Description" placeholder="Describe the property, its location, and what makes it great for students…"
                  rows={4} value={form.description} onChange={(e) => update("description", e.target.value)} required />
              </motion.div>
            )}

            {/* Step 1 – Details & Amenities */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                <h2 className="text-xl font-bold text-urugo-ink dark:text-white mb-6">Details &amp; Amenities</h2>

                <div className="grid grid-cols-3 gap-4">
                  <Input label="Bedrooms" type="number" min="1" placeholder="3"
                    value={form.rooms} onChange={(e) => update("rooms", e.target.value)} required />
                  <Input label="Bathrooms" type="number" min="1" placeholder="2"
                    value={form.bathrooms} onChange={(e) => update("bathrooms", e.target.value)} required />
                  <Input label="Roommates Needed" type="number" min="0" placeholder="2"
                    value={form.roommatesNeeded} onChange={(e) => update("roommatesNeeded", e.target.value)} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-urugo-ink dark:text-white">Gender Preference</label>
                  <div className="flex gap-3">
                    {[["mixed","Mixed / Any"],["female","Female only"],["male","Male only"]].map(([v, l]) => (
                      <button type="button" key={v} onClick={() => update("genderPreference", v)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                          form.genderPreference === v
                            ? "bg-urugo-teal-700 border-urugo-teal-700 text-white"
                            : "border-urugo-teal-200 dark:border-urugo-dark-border text-urugo-ink/70 dark:text-white/60"
                        }`}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-urugo-ink dark:text-white mb-3 block">Amenities</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {amenityOptions.map((a) => (
                      <button type="button" key={a} onClick={() => toggleAmenity(a)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm border transition-colors text-left ${
                          selectedAmenities.includes(a)
                            ? "bg-urugo-teal-50 dark:bg-urugo-teal-900/20 border-urugo-teal-400 text-urugo-teal-700 dark:text-urugo-teal-300 font-medium"
                            : "border-urugo-teal-100 dark:border-urugo-dark-border text-urugo-ink/70 dark:text-white/60"
                        }`}>
                        {selectedAmenities.includes(a) && <CheckCircle size={13} className="shrink-0" />}
                        {a}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-2 border-dashed border-urugo-teal-200 dark:border-urugo-dark-border rounded-2xl p-8 text-center cursor-pointer hover:border-urugo-teal-400 transition-colors">
                  <Upload size={28} className="mx-auto mb-3 text-urugo-ink/30 dark:text-white/30" />
                  <p className="text-sm font-medium text-urugo-ink dark:text-white mb-1">Upload Property Photos</p>
                  <p className="text-xs text-urugo-ink/50 dark:text-white/50">PNG, JPG up to 10MB each · at least 3 photos recommended</p>
                </div>
              </motion.div>
            )}

            {/* Step 2 – Verification */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                <h2 className="text-xl font-bold text-urugo-ink dark:text-white mb-2">Landlord Verification</h2>
                <p className="text-sm text-urugo-ink/60 dark:text-white/60 mb-6">
                  We verify all landlords via National ID and UPI to protect students from scams.
                </p>

                <Input label="Full Name (as on National ID)" placeholder="Your legal name"
                  value={form.ownerName} onChange={(e) => update("ownerName", e.target.value)} required />

                <Input label="National ID Number (NID)" placeholder="1 19XX X XXXXXXX X XX"
                  value={form.nationalId} onChange={(e) => update("nationalId", e.target.value)} required />

                <Input label="Unique Parcel Identifier (UPI)" placeholder="Property UPI from land registry"
                  value={form.upiNumber} onChange={(e) => update("upiNumber", e.target.value)} required
                  hint="Find your UPI on the Rwanda Land Portal: land.rw" />

                <div className="border-2 border-dashed border-urugo-amber-200 dark:border-urugo-amber-900/30 rounded-2xl p-6 text-center cursor-pointer hover:border-urugo-amber-400 transition-colors">
                  <Upload size={24} className="mx-auto mb-2 text-urugo-amber-400" />
                  <p className="text-sm font-medium text-urugo-ink dark:text-white mb-1">Upload National ID Copy</p>
                  <p className="text-xs text-urugo-ink/50 dark:text-white/50">Front and back · JPG or PNG · Max 5MB</p>
                </div>

                <div className="bg-urugo-amber-50 dark:bg-urugo-amber-900/10 border border-urugo-amber-200 dark:border-urugo-amber-900/30 rounded-xl p-4">
                  <div className="flex gap-3">
                    <BadgeCheck size={18} className="text-urugo-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-urugo-ink/70 dark:text-white/70 leading-relaxed">
                      Your identity documents are encrypted and only used for verification. They are never shared with students or third parties. Review takes 2–3 business days.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3 – Review */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="text-xl font-bold text-urugo-ink dark:text-white mb-6">Review your listing</h2>

                <div className="space-y-4 mb-8">
                  {[
                    ["Title", form.title],
                    ["Type", form.type],
                    ["Location", `${form.sector}, ${form.district}`],
                    ["Near", form.nearUniversity],
                    ["Monthly Rent", `${Number(form.monthlyRent).toLocaleString()} RWF`],
                    ["Bedrooms", form.rooms],
                    ["Bathrooms", form.bathrooms],
                    ["Roommates Needed", form.roommatesNeeded || "0"],
                    ["Gender Preference", form.genderPreference],
                    ["Amenities", selectedAmenities.join(", ") || "None selected"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-4 border-b border-urugo-teal-50 dark:border-urugo-dark-border pb-3">
                      <span className="text-sm text-urugo-ink/50 dark:text-white/40 w-36 shrink-0">{k}</span>
                      <span className="text-sm text-urugo-ink dark:text-white font-medium">{v || "—"}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-3 mb-6">
                  <input type="checkbox" id="agree" required className="mt-1 accent-urugo-teal-700" />
                  <label htmlFor="agree" className="text-sm text-urugo-ink/70 dark:text-white/60">
                    I confirm that all information is accurate and I agree to UrugoShare's{" "}
                    <a href="/terms" className="text-urugo-amber-600 hover:underline">Terms of Service</a> and{" "}
                    <a href="/privacy" className="text-urugo-amber-600 hover:underline">Privacy Policy</a>.
                  </label>
                </div>
              </motion.div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-urugo-teal-50 dark:border-urugo-dark-border">
              <button type="button" onClick={() => setStep((p) => p - 1)}
                disabled={step === 0}
                className="flex items-center gap-2 text-sm font-medium text-urugo-ink/60 dark:text-white/50 hover:text-urugo-ink dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors">
                <ChevronLeft size={16} /> Previous
              </button>

              {step < steps.length - 1 ? (
                <button type="button" onClick={() => setStep((p) => p + 1)}
                  className="flex items-center gap-2 bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-6 py-2.5 rounded-full transition-colors">
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button type="submit"
                  className="flex items-center gap-2 bg-urugo-amber-500 hover:bg-urugo-amber-600 text-white font-semibold px-8 py-2.5 rounded-full transition-colors">
                  <CheckCircle size={16} /> Submit Listing
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </main>
  );
}
