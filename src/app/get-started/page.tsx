"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Lock, User, Eye, EyeOff, BadgeCheck, GraduationCap, Building2, CheckCircle } from "lucide-react";
import Input from "@/components/ui/Input";

type Role = "student" | "landlord";

const universities = [
  "University of Rwanda", "AUCA", "ULK", "ALU", "CMU Africa", "KIM", "Other",
];

export default function GetStartedPage() {
  const [role, setRole] = useState<Role>("student");
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", password: "",
    university: universities[0], studentId: "",
  });
  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  if (submitted) {
    return (
      <div className="min-h-screen bg-urugo-cloud dark:bg-urugo-dark-bg flex items-center justify-center px-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-urugo-ink dark:text-white mb-3">
            Account created!
          </h1>
          <p className="text-urugo-ink/60 dark:text-white/60 mb-8">
            Welcome to UrugoShare, {form.name.split(" ")[0]}. Check your email to verify your account.
          </p>
          <Link href="/find-housing"
            className="inline-flex items-center gap-2 bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
            Start Browsing
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-urugo-cloud dark:bg-urugo-dark-bg flex">
      {/* Left panel — building photo */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <Image
          src="/login-building.jpg"
          alt="UrugoShare verified housing in Rwanda"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-urugo-teal-900/75" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="UrugoShare"
              width={28}
              height={28}
              className="invert"
              style={{ width: "auto", height: "auto" }}
            />
            <span className="text-xl font-bold text-white">UrugoShare</span>
          </Link>

          <div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Join thousands of<br /> students finding<br /> trusted homes.
            </h2>
            <p className="text-white/60 mb-8">Free to join · Verified community · No broker fees</p>
            <div className="grid grid-cols-2 gap-4">
              {[["100,000+","Eligible students"],["50%+","Avg. rent savings"],["100%","Verified landlords"],["3 days","Avg. time to match"]].map(([v,l]) => (
                <div key={l} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <p className="text-2xl font-bold text-white">{v}</p>
                  <p className="text-xs text-white/60 mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-white/30 text-xs">© {new Date().getFullYear()} UrugoShare.</p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <Image
              src="/logo.png"
              alt="UrugoShare"
              width={24}
              height={24}
              className="dark:invert"
              style={{ width: "auto", height: "auto" }}
            />
            <span className="font-bold text-urugo-ink dark:text-white">UrugoShare</span>
          </Link>

          <h1 className="text-2xl font-bold text-urugo-ink dark:text-white mb-1">Create your account</h1>
          <p className="text-urugo-ink/60 dark:text-white/60 mb-6">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-urugo-amber-600 hover:underline font-medium">Sign in</Link>
          </p>

          <div className="flex rounded-xl border border-urugo-teal-200 dark:border-urugo-dark-border overflow-hidden mb-7">
            {([["student","Student"],["landlord","Landlord"]] as const).map(([r, label]) => (
              <button key={r} type="button" onClick={() => setRole(r)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold transition-colors ${
                  role === r
                    ? "bg-urugo-teal-700 text-white"
                    : "text-urugo-ink/60 dark:text-white/50 hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-surface"
                }`}>
                {r === "student" ? <GraduationCap size={16} /> : <Building2 size={16} />}
                {label}
              </button>
            ))}
          </div>

          {step === 0 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <Input label="Full Name" placeholder="Your full name" icon={<User size={16} />}
                value={form.name} onChange={(e) => update("name", e.target.value)} required />
              <Input label="Email" type="email" placeholder={role === "student" ? "you@university.ac.rw" : "you@example.com"}
                icon={<Mail size={16} />} value={form.email} onChange={(e) => update("email", e.target.value)} required />
              <div className="relative">
                <Input label="Password" type={showPassword ? "text" : "password"} placeholder="Min. 8 characters"
                  icon={<Lock size={16} />} value={form.password} onChange={(e) => update("password", e.target.value)}
                  hint="Use at least 8 characters" required />
                <button type="button" onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 bottom-2.5 text-urugo-ink/40 dark:text-white/40 hover:text-urugo-ink transition-colors">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <button type="button" onClick={() => setStep(1)}
                className="w-full bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold py-3.5 rounded-full transition-colors">
                Continue
              </button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <h3 className="font-bold text-urugo-ink dark:text-white">
                {role === "student" ? "Verify your student status" : "Verify as a landlord"}
              </h3>
              <p className="text-sm text-urugo-ink/60 dark:text-white/60">
                {role === "student"
                  ? "Your university email or student ID verifies your status."
                  : "We verify landlords via National ID and UPI to protect students."}
              </p>

              {role === "student" && (
                <>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-urugo-ink dark:text-white">University</label>
                    <select value={form.university} onChange={(e) => update("university", e.target.value)}
                      className="rounded-xl border border-urugo-teal-200 dark:border-urugo-dark-border bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-urugo-amber-400">
                      {universities.map((u) => <option key={u}>{u}</option>)}
                    </select>
                  </div>
                  <Input label="Student ID Number" placeholder="e.g. 220012345"
                    value={form.studentId} onChange={(e) => update("studentId", e.target.value)} />
                  <div className="border-2 border-dashed border-urugo-teal-200 dark:border-urugo-dark-border rounded-xl p-5 text-center cursor-pointer hover:border-urugo-teal-400 transition-colors">
                    <BadgeCheck size={22} className="mx-auto mb-2 text-urugo-ink/30 dark:text-white/20"/>
                    <p className="text-sm font-medium text-urugo-ink dark:text-white">Upload Student ID</p>
                    <p className="text-xs text-urugo-ink/40 dark:text-white/30 mt-0.5">Optional — speeds up verification</p>
                  </div>
                </>
              )}

              {role === "landlord" && (
                <div className="bg-urugo-amber-50 dark:bg-urugo-amber-900/10 border border-urugo-amber-200 dark:border-urugo-amber-900/30 rounded-xl p-4">
                  <p className="text-xs text-urugo-ink/70 dark:text-white/70">
                    You will submit your National ID and UPI number when you list your first property. This can be completed after account creation.
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(0)}
                  className="flex-1 border border-urugo-teal-200 dark:border-urugo-dark-border text-urugo-ink/70 dark:text-white/60 font-semibold py-3 rounded-full hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-surface transition-colors">
                  Back
                </button>
                <button type="button" onClick={() => setSubmitted(true)}
                  className="flex-1 bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold py-3 rounded-full transition-colors">
                  Create Account
                </button>
              </div>
            </motion.div>
          )}

          <p className="text-xs text-center text-urugo-ink/40 dark:text-white/30 mt-6">
            By creating an account you agree to our{" "}
            <Link href="/terms" className="underline hover:text-urugo-amber-600">Terms</Link> and{" "}
            <Link href="/privacy" className="underline hover:text-urugo-amber-600">Privacy Policy</Link>.
          </p>
        </motion.div>
      </div>
    </div>
  );
}