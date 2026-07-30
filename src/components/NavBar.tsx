"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { motion, AnimatePresence } from "framer-motion";

const mainLinks = [
  { href: "/find-housing", label: "Find Housing" },
  { href: "/list-property", label: "List Property" },
  { href: "/pricing", label: "Pricing" },
];

const moreLinks = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/roommate-matching", label: "Roommate Matching" },
  { href: "/cost-splitting", label: "Cost Splitting" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-urugo-dark-surface/95 backdrop-blur-md shadow-sm"
          : "bg-white/90 dark:bg-urugo-dark-surface/90 backdrop-blur"
      } border-b border-urugo-teal-100 dark:border-urugo-dark-border`}
    >
      <nav className="mx-auto max-w-7xl px-5 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image src="/logo.png" alt="UrugoShare" width={28} height={28} className="dark:invert" />
          <span className="text-lg font-bold text-urugo-ink dark:text-white">UrugoShare</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {mainLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative px-3 py-2 rounded-lg transition-colors ${
                  isActive(link.href)
                    ? "text-urugo-teal-700 dark:text-white bg-urugo-teal-50 dark:bg-urugo-teal-900/20"
                    : "text-urugo-ink/70 dark:text-white/60 hover:text-urugo-ink dark:hover:text-white hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-border"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-1 left-3 right-3 h-0.5 bg-urugo-amber-500 rounded-full"
                  />
                )}
              </Link>
            </li>
          ))}

          {/* More dropdown */}
          <li className="relative">
            <button
              onClick={() => setMoreOpen((p) => !p)}
              onBlur={() => setTimeout(() => setMoreOpen(false), 150)}
              className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors text-sm font-medium ${
                moreLinks.some((l) => isActive(l.href))
                  ? "text-urugo-teal-700 dark:text-white bg-urugo-teal-50 dark:bg-urugo-teal-900/20"
                  : "text-urugo-ink/70 dark:text-white/60 hover:text-urugo-ink dark:hover:text-white hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-border"
              }`}
            >
              More
              <ChevronDown size={14} className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-1.5 w-52 bg-white dark:bg-urugo-dark-surface border border-urugo-teal-100 dark:border-urugo-dark-border rounded-xl shadow-lg overflow-hidden py-1"
                >
                  {moreLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center px-4 py-2.5 text-sm transition-colors ${
                        isActive(link.href)
                          ? "text-urugo-teal-700 dark:text-urugo-teal-300 bg-urugo-teal-50 dark:bg-urugo-teal-900/20 font-semibold"
                          : "text-urugo-ink/80 dark:text-white/70 hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-border"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ul>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-2">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle dark mode"
              className="p-2 rounded-full text-urugo-ink/60 dark:text-white/60 hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-border transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -30, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 30, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
          )}

          <Link
            href="/sign-in"
            className="text-sm font-medium text-urugo-ink/70 dark:text-white/60 hover:text-urugo-amber-600 dark:hover:text-urugo-amber-300 transition-colors px-2"
          >
            Sign in
          </Link>
          <Link
            href="/get-started"
            className="bg-urugo-teal-700 hover:bg-urugo-teal-600 active:bg-urugo-teal-900 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle dark mode"
              className="p-2 rounded-full text-urugo-ink/60 dark:text-white/60"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="p-2 rounded-full text-urugo-ink dark:text-white hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-border transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={{ rotate: -30, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 30, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="block"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-urugo-teal-100 dark:border-urugo-dark-border bg-white dark:bg-urugo-dark-surface"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {[...mainLinks, ...moreLinks].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-urugo-teal-50 dark:bg-urugo-teal-900/20 text-urugo-teal-700 dark:text-white"
                      : "text-urugo-ink/80 dark:text-white/70 hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-border"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="border-t border-urugo-teal-100 dark:border-urugo-dark-border mt-2 pt-3 flex flex-col gap-2">
                <Link
                  href="/sign-in"
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-urugo-ink/80 dark:text-white/70 hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-border transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/get-started"
                  className="bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white text-center font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  Get Started — it&apos;s free
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
