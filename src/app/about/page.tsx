"use client";

import { motion } from "framer-motion";
import { Heart, Users, Home, Shield, Target, Eye, Award, Calendar } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Avatar from "@/components/ui/Avatar";

const team = [
  { name: "Uwonkunda Nelly Blande", role: "Founder & CEO", image: "/team/nelly.jpg", bio: "Visionary leader passionate about transforming student housing in Rwanda." },
  { name: "Uwababyeyi Marie Joyeuse", role: "Co-founder", image: "/team/marie.jpg", bio: "Operations expert ensuring a seamless user experience." },
  { name: "Umwaliwase Fortune", role: "Marketing Lead", image: "/team/fortune.jpg", bio: "Creative strategist driving brand awareness and student engagement." },
  { name: "Venusse Oganze", role: "Web Developer", image: "/team/venusse.jpg", bio: "Full-stack developer building scalable solutions for students." },
  
];

const values = [
  { icon: Shield, title: "Trust", description: "We verify all users and properties to ensure a safe, trustworthy platform." },
  { icon: Heart, title: "Community", description: "Building a supportive community of students and landlords across Rwanda." },
  { icon: Home, title: "Affordability", description: "Making quality housing accessible and affordable for all students." },
  { icon: Users, title: "Transparency", description: "Clear pricing, honest reviews, and open communication at every step." },
];

const milestones = [
  { year: "2026", title: "Founded", description: "UrugoShare was founded with a mission to transform student housing in Rwanda." },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-20">
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">About UrugoShare</h1>
            <p className="text-xl text-white/70 mb-8">
              Empowering students to find trusted, affordable housing across Rwanda through innovation, community, and transparency.
            </p>
            <div className="flex items-center justify-center gap-4">
              <a href="/find-housing" className="bg-white text-urugo-teal-900 hover:bg-urugo-amber-50 font-semibold px-7 py-3.5 rounded-full transition-colors">
                Find Housing
              </a>
              <a href="/contact" className="border border-white/30 text-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-full transition-colors">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 py-20 space-y-20">
        {/* Mission / Vision / Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Target, color: "text-urugo-teal-700", bg: "bg-urugo-teal-100 dark:bg-urugo-teal-900/30", title: "Our Mission", body: "To provide every Rwandan student with access to safe, affordable, and verified housing while fostering a community of trust and collaboration." },
            { icon: Eye, color: "text-urugo-amber-600", bg: "bg-urugo-amber-100 dark:bg-urugo-amber-900/30", title: "Our Vision", body: "A Rwanda where every student has a home they can trust, and every landlord has access to reliable, verified tenants." },
            { icon: Award, color: "text-green-600", bg: "bg-green-100 dark:bg-green-900/30", title: "Our Values", body: "Trust, transparency, community, and affordability guide everything we do at UrugoShare." },
          ].map(({ icon: Icon, color, bg, title, body }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-8 text-center">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${bg} flex items-center justify-center`}>
                <Icon size={28} className={color} />
              </div>
              <h2 className="text-2xl font-bold text-urugo-ink dark:text-white mb-3">{title}</h2>
              <p className="text-urugo-ink/70 dark:text-white/70">{body}</p>
            </motion.div>
          ))}
        </div>

        {/* Core values grid */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, description }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-6 text-center hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-urugo-teal-100 dark:bg-urugo-teal-900/30 flex items-center justify-center">
                  <Icon size={22} className="text-urugo-teal-700" />
                </div>
                <h3 className="text-lg font-bold text-urugo-ink dark:text-white mb-2">{title}</h3>
                <p className="text-urugo-ink/60 dark:text-white/60 text-sm">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Our Story */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white text-center mb-10">Our Story</h2>
          <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-8 max-w-3xl mx-auto space-y-4">
            {[
              "UrugoShare was born from a simple observation: too many Rwandan students struggle to find safe, affordable housing, while many landlords struggle to find reliable tenants. The process was fragmented, untrustworthy, and often expensive.",
              "Founded in 2026, UrugoShare is set out to change this by creating a platform that verifies both students and landlords, provides transparent pricing, and uses smart matching to connect compatible roommates.",
              "Today, we're proud to serve thousands of students across Rwanda, helping them find not just a room, but a home where they can focus on their studies and build lifelong connections.",
            ].map((para, i) => (
              <p key={i} className="text-urugo-ink/70 dark:text-white/70 leading-relaxed">{para}</p>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white text-center mb-12">Our Journey</h2>
          <div className="max-w-3xl mx-auto">
            {milestones.map(({ year, title, description }, i) => (
              <motion.div key={title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }}
                className="flex gap-6 mb-8">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-urugo-teal-100 dark:bg-urugo-teal-900/30 flex items-center justify-center shrink-0">
                    <Calendar size={20} className="text-urugo-teal-700" />
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-urugo-teal-100 dark:bg-urugo-dark-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-urugo-amber-600 font-semibold mb-1">{year}</p>
                  <h3 className="text-xl font-bold text-urugo-ink dark:text-white mb-2">{title}</h3>
                  <p className="text-urugo-ink/70 dark:text-white/70">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-urugo-ink dark:text-white text-center mb-4">Meet Our Team</h2>
          <p className="text-urugo-ink/60 dark:text-white/60 text-center mb-12 max-w-2xl mx-auto">
            A passionate team of Rwandans dedicated to making student housing better for everyone.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {team.map(({ name, role, image, bio }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-6 flex items-center gap-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <Avatar src={image} alt={name} size="2xl" className="shrink-0" />
                <div className="text-left">
                  <h3 className="text-lg font-bold text-urugo-ink dark:text-white mb-1">{name}</h3>
                  <p className="text-urugo-amber-600 font-medium text-sm mb-3">{role}</p>
                  <p className="text-sm text-urugo-ink/60 dark:text-white/60">{bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}