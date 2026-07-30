"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, BadgeCheck } from "lucide-react";
import Input from "@/components/ui/Input";

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — building photo */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background building photo */}
        <Image
          src="/login-building.jpg"
          alt="UrugoShare verified housing in Rwanda"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-urugo-teal-900/75" />

        {/* Content over photo */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="UrugoShare" width={28} height={28} className="invert" />
            <span className="text-xl font-bold text-white">UrugoShare</span>
          </Link>

          <div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Find a trusted room,<br /> and the right people<br /> to share it with.
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Verified students · Verified landlords · Zero broker fees.
            </p>
            <div className="flex flex-col gap-3 mb-10">
              {[
                "Verified listings only",
                "Smart roommate matching",
                "Transparent cost splitting",
              ].map((f) => (
                <div key={f} className="flex items-center gap-3 text-white/85">
                  <BadgeCheck size={18} className="text-urugo-amber-400 shrink-0" />
                  <span className="text-sm">{f}</span>
                </div>
              ))}
            </div>

            {/* Contact card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-white/50 text-xs uppercase tracking-widest mb-2">Need help?</p>
              <p className="text-white text-sm font-medium">uwonkundanellyblande@gmail.com</p>
              <p className="text-white/80 text-sm">+250 798 684 424</p>
            </div>
          </div>

          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} UrugoShare. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-urugo-cloud dark:bg-urugo-dark-bg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <Image src="/logo.png" alt="UrugoShare" width={24} height={24} className="dark:invert" />
            <span className="font-bold text-urugo-ink dark:text-white">UrugoShare</span>
          </Link>

          <h1 className="text-2xl font-bold text-urugo-ink dark:text-white mb-1">Welcome back</h1>
          <p className="text-urugo-ink/60 dark:text-white/60 mb-8">
            Don&apos;t have an account?{" "}
            <Link href="/get-started" className="text-urugo-amber-600 hover:underline font-medium">
              Sign up free
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="University Email or Email"
              type="email"
              placeholder="you@university.ac.rw"
              icon={<Mail size={16} />}
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              required
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                icon={<Lock size={16} />}
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 bottom-2.5 text-urugo-ink/40 dark:text-white/40 hover:text-urugo-ink dark:hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-urugo-teal-700 rounded" />
                <span className="text-urugo-ink/70 dark:text-white/60">Remember me</span>
              </label>
              <Link href="#" className="text-urugo-amber-600 hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold py-3.5 rounded-full transition-colors"
            >
              Sign In
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-urugo-teal-100 dark:border-urugo-dark-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-urugo-cloud dark:bg-urugo-dark-bg px-4 text-xs text-urugo-ink/40 dark:text-white/30">
                or continue with
              </span>
            </div>
          </div>

          <button className="w-full flex items-center justify-center gap-3 border border-urugo-teal-200 dark:border-urugo-dark-border rounded-full py-3 text-sm font-medium text-urugo-ink dark:text-white hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-surface transition-colors">
            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-xs text-urugo-ink/40 dark:text-white/30 mt-6">
            Questions?{" "}
            <a href="mailto:uwonkundanellyblande@gmail.com" className="hover:text-urugo-amber-600 transition-colors">
              uwonkundanellyblande@gmail.com
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
