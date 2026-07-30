import Link from "next/link";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main>
      <Navbar />

      <section className="min-h-[60vh] flex items-center justify-center bg-urugo-cloud dark:bg-urugo-dark-bg py-20">
        <div className="text-center px-5">
          <p className="text-sm font-semibold text-urugo-amber-600 dark:text-urugo-amber-300 mb-3 uppercase tracking-widest">
            404
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white mb-4">
            This page doesn&apos;t exist
          </h1>
          <p className="text-urugo-ink/60 dark:text-white/60 max-w-md mx-auto mb-8 text-lg">
            The page you&apos;re looking for may have been moved, renamed, or doesn&apos;t exist yet.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              <Home size={18} />
              Back to Home
            </Link>
            <Link
              href="/find-housing"
              className="inline-flex items-center gap-2 border border-urugo-teal-300 dark:border-urugo-dark-border text-urugo-ink dark:text-white font-semibold px-6 py-3 rounded-full hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-surface transition-colors"
            >
              <Search size={18} />
              Find Housing
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
