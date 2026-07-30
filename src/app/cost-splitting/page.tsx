"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, Calculator, Users, Copy, CheckCheck } from "lucide-react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import Input from "@/components/ui/Input";
import FadeIn from "@/components/FadeIn";

interface CostItem {
  id: string;
  label: string;
  amount: string;
}

const defaultCosts: CostItem[] = [
  { id: "rent", label: "Rent", amount: "" },
  { id: "water", label: "Water", amount: "" },
  { id: "electricity", label: "Electricity", amount: "" },
  { id: "internet", label: "Internet / WiFi", amount: "" },
  { id: "security", label: "Security", amount: "" },
  { id: "garbage", label: "Garbage", amount: "" },
];

export default function CostSplittingPage() {
  const [roommates, setRoommates] = useState(2);
  const [costs, setCosts] = useState<CostItem[]>(defaultCosts);
  const [customItems, setCustomItems] = useState<CostItem[]>([]);
  const [copied, setCopied] = useState(false);

  const updateCost = (id: string, value: string, isCustom = false) => {
    const setter = isCustom ? setCustomItems : setCosts;
    setter((prev) => prev.map((c) => (c.id === id ? { ...c, amount: value } : c)));
  };

  const addCustomItem = () => {
    setCustomItems((p) => [
      ...p,
      { id: `custom-${Date.now()}`, label: "Custom cost", amount: "" },
    ]);
  };

  const removeCustomItem = (id: string) => {
    setCustomItems((p) => p.filter((c) => c.id !== id));
  };

  const updateCustomLabel = (id: string, label: string) => {
    setCustomItems((p) => p.map((c) => (c.id === id ? { ...c, label } : c)));
  };

  const allCosts = [...costs, ...customItems];

  const { total, perPerson, breakdown } = useMemo(() => {
    const total = allCosts.reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
    const perPerson = roommates > 0 ? Math.round(total / roommates) : 0;
    const breakdown = allCosts
      .filter((c) => Number(c.amount) > 0)
      .map((c) => ({
        label: c.label,
        total: Number(c.amount),
        perPerson: Math.round(Number(c.amount) / roommates),
      }));
    return { total, perPerson, breakdown };
  }, [allCosts, roommates]);

  const handleCopy = () => {
    const lines = [
      `UrugoShare Cost Split — ${roommates} roommates`,
      ``,
      ...breakdown.map((b) => `${b.label}: ${b.total.toLocaleString()} RWF → ${b.perPerson.toLocaleString()} RWF each`),
      ``,
      `Total: ${total.toLocaleString()} RWF`,
      `Each person pays: ${perPerson.toLocaleString()} RWF/mo`,
    ].join("\n");
    navigator.clipboard.writeText(lines).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-urugo-teal-700 dark:bg-urugo-teal-900 pt-14 pb-24">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <Calculator size={13} /> Free Calculator
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Cost Splitting Calculator
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Divide rent, utilities, and bills fairly among your roommates — zero arguments guaranteed.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 -mt-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Inputs */}
          <div className="lg:col-span-3">
            <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-7 shadow-sm">
              {/* Roommate count */}
              <div className="mb-7">
                <label className="text-sm font-semibold text-urugo-ink dark:text-white mb-3 block">
                  Number of Roommates
                </label>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setRoommates((p) => Math.max(1, p - 1))}
                    className="w-10 h-10 rounded-full border border-urugo-teal-200 dark:border-urugo-dark-border flex items-center justify-center text-urugo-ink dark:text-white hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-bg transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <div className="flex items-center gap-2">
                    <Users size={20} className="text-urugo-teal-700" />
                    <span className="text-3xl font-bold text-urugo-ink dark:text-white w-8 text-center">
                      {roommates}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRoommates((p) => Math.min(10, p + 1))}
                    className="w-10 h-10 rounded-full border border-urugo-teal-200 dark:border-urugo-dark-border flex items-center justify-center text-urugo-ink dark:text-white hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-bg transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Default cost items */}
              <div className="space-y-4 mb-4">
                {costs.map((c) => (
                  <Input
                    key={c.id}
                    label={c.label}
                    type="number"
                    placeholder="0"
                    value={c.amount}
                    onChange={(e) => updateCost(c.id, e.target.value)}
                  />
                ))}
              </div>

              {/* Custom items */}
              {customItems.map((c) => (
                <div key={c.id} className="flex gap-2 mb-3">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={c.label}
                      onChange={(e) => updateCustomLabel(c.id, e.target.value)}
                      placeholder="Label"
                      className="w-full rounded-xl border border-urugo-teal-200 dark:border-urugo-dark-border bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white px-4 py-2.5 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-urugo-amber-400"
                    />
                    <input
                      type="number"
                      value={c.amount}
                      onChange={(e) => updateCost(c.id, e.target.value, true)}
                      placeholder="Amount (RWF)"
                      className="w-full rounded-xl border border-urugo-teal-200 dark:border-urugo-dark-border bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-urugo-amber-400"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCustomItem(c.id)}
                    className="self-start mt-0.5 w-9 h-9 rounded-full border border-red-200 dark:border-red-900/40 text-red-500 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={addCustomItem}
                className="flex items-center gap-2 text-sm font-medium text-urugo-teal-700 dark:text-urugo-teal-300 hover:text-urugo-teal-600 transition-colors mt-2"
              >
                <Plus size={15} /> Add custom cost
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            <div className="sticky top-20">
              <motion.div
                key={`${total}-${roommates}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-urugo-teal-700 dark:bg-urugo-teal-900 rounded-2xl p-7 text-white mb-4"
              >
                <p className="text-white/60 text-sm mb-1">Each person pays</p>
                <p className="text-5xl font-bold mb-1">
                  {perPerson.toLocaleString()}
                </p>
                <p className="text-white/60 text-sm">RWF / month</p>

                <div className="border-t border-white/20 mt-5 pt-5 flex justify-between text-sm">
                  <span className="text-white/60">Total monthly</span>
                  <span className="font-semibold">{total.toLocaleString()} RWF</span>
                </div>
                <div className="flex justify-between text-sm mt-2">
                  <span className="text-white/60">Split between</span>
                  <span className="font-semibold">{roommates} people</span>
                </div>
              </motion.div>

              {/* Breakdown */}
              {breakdown.length > 0 && (
                <div className="bg-white dark:bg-urugo-dark-surface rounded-2xl border border-urugo-teal-100 dark:border-urugo-dark-border p-5 mb-4">
                  <h3 className="font-bold text-urugo-ink dark:text-white text-sm mb-4">Breakdown</h3>
                  <div className="space-y-2.5">
                    {breakdown.map((b) => (
                      <div key={b.label} className="flex items-center justify-between text-sm">
                        <span className="text-urugo-ink/70 dark:text-white/70">{b.label}</span>
                        <span className="font-semibold text-urugo-ink dark:text-white">
                          {b.perPerson.toLocaleString()} RWF
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleCopy}
                disabled={total === 0}
                className="flex items-center justify-center gap-2 w-full border border-urugo-teal-300 dark:border-urugo-dark-border text-urugo-ink dark:text-white font-semibold py-3 rounded-full hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-bg transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                {copied ? <CheckCheck size={16} className="text-green-600" /> : <Copy size={16} />}
                {copied ? "Copied!" : "Copy to share"}
              </button>
            </div>
          </div>
        </div>

        {/* Tips */}
        <FadeIn className="mt-12">
          <div className="bg-urugo-cloud dark:bg-urugo-dark-bg rounded-2xl p-8 border border-urugo-teal-100 dark:border-urugo-dark-border">
            <h2 className="text-lg font-bold text-urugo-ink dark:text-white mb-4">Cost-splitting tips</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { tip: "Split equally by default, then adjust for room size differences." },
                { tip: "Use MTN MoMo or Airtel Money to collect each person's share monthly." },
                { tip: "Agree on a payment deadline at the start — first or fifth of the month works best." },
              ].map(({ tip }, i) => (
                <div key={i} className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-urugo-amber-100 dark:bg-urugo-amber-900/20 text-urugo-amber-700 font-bold text-xs flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-sm text-urugo-ink/70 dark:text-white/70">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      <Footer />
    </main>
  );
}
