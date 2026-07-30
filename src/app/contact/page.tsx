"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const contactInfo = [
    { icon: Mail, color: "text-urugo-teal-700", bg: "bg-urugo-teal-100 dark:bg-urugo-teal-900/30", label: "Email", value: "support@urugoshare.rw", sub: "We'll respond within 24 hours" },
    { icon: Phone, color: "text-urugo-amber-600", bg: "bg-urugo-amber-100 dark:bg-urugo-amber-900/20", label: "Phone", value: "+250 788 000 000", sub: "Mon–Fri, 9am–5pm" },
    { icon: MapPin, color: "text-green-600", bg: "bg-green-100 dark:bg-green-900/20", label: "Office", value: "Kigali, Rwanda", sub: "KG 123 Ave, Kacyiru" },
    { icon: Clock, color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/20", label: "Support Hours", value: "Monday – Friday", sub: "9:00 AM – 5:00 PM (CAT)" },
  ];

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-20">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-white/15 flex items-center justify-center">
            <MessageCircle size={28} className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Contact Us</h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            {contactInfo.map(({ icon: Icon, color, bg, label, value, sub }) => (
              <div key={label} className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-full ${bg} flex items-center justify-center shrink-0`}>
                    <Icon size={20} className={color} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-urugo-ink dark:text-white mb-0.5">{label}</h3>
                    <p className="text-urugo-ink/80 dark:text-white/80 text-sm">{value}</p>
                    <p className="text-xs text-urugo-ink/50 dark:text-white/50 mt-0.5">{sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-8">
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                    <Send size={28} className="text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-urugo-ink dark:text-white mb-2">Message sent!</h3>
                  <p className="text-urugo-ink/60 dark:text-white/60">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSent(false)}
                    className="mt-6 text-sm font-medium text-urugo-amber-600 hover:underline">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-urugo-ink dark:text-white mb-6">Send us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input label="Your Name" type="text" placeholder="John Doe" value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
                      <Input label="Email Address" type="email" placeholder="you@example.com" value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required />
                    </div>
                    <Input label="Subject" type="text" placeholder="How can we help?" value={form.subject}
                      onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} required />
                    <Textarea label="Message" placeholder="Tell us more about your inquiry…" rows={7} value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} required />
                    <button type="submit"
                      className="flex items-center justify-center gap-2 w-full bg-urugo-teal-700 hover:bg-urugo-teal-600 text-white font-semibold py-3.5 rounded-full transition-colors">
                      <Send size={16} /> Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-8 bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border overflow-hidden">
          <div className="aspect-video bg-urugo-teal-50 dark:bg-urugo-teal-900/20 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={44} className="mx-auto mb-3 text-urugo-teal-700/40" />
              <p className="text-urugo-ink/50 dark:text-white/40 font-medium">Kigali, Rwanda</p>
              <p className="text-xs text-urugo-ink/30 dark:text-white/30 mt-1">Map integration coming soon</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
