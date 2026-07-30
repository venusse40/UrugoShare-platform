import type { FAQ } from "./mockData";

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "How do I verify my student status?",
    answer:
      "Register with your official university email, or upload a photo of your valid student ID. Our team reviews submissions within 24–48 hours and sends a confirmation email once approved.",
    category: "verification",
    helpful: 142,
  },
  {
    id: "faq-2",
    question: "Which universities are currently supported?",
    answer:
      "We support University of Rwanda (all campuses), AUCA, ULK, ALU, CMU Africa, KIM, and other accredited institutions. Contact us if your university is not listed and we will add it within 48 hours.",
    category: "universities",
    helpful: 98,
  },
  {
    id: "faq-3",
    question: "Is UrugoShare free to use?",
    answer:
      "Yes, basic access is completely free. Browse listings, create a profile, and use roommate matching at no cost. Premium features such as priority listings and unlimited in-app messaging are available on paid plans.",
    category: "payments",
    helpful: 215,
  },
  {
    id: "faq-4",
    question: "How does the roommate matching algorithm work?",
    answer:
      "Our algorithm matches students based on budget range, university proximity, study habits, sleep schedule, cleanliness standards, noise preference, cooking habits, and lifestyle preferences. Each match displays a compatibility percentage.",
    category: "matching",
    helpful: 187,
  },
  {
    id: "faq-5",
    question: "How do I know a listing is genuine and not a scam?",
    answer:
      "Every verified listing has been manually reviewed. Landlords must submit their National ID and verify property ownership through Rwanda's UPI system. Listings with a Verified badge have passed our full review. Never transfer money outside the platform.",
    category: "scams",
    helpful: 231,
  },
  {
    id: "faq-6",
    question: "How does the cost splitting tool work?",
    answer:
      "Enter total rent, utilities, internet, water, electricity, security, and garbage costs. The calculator divides them equally — or by custom ratios — among your roommates. Each person receives a clear monthly breakdown.",
    category: "payments",
    helpful: 104,
  },
  {
    id: "faq-7",
    question: "How do landlords verify their properties?",
    answer:
      "Landlords submit their National ID and the property's Unique Parcel Identifier (UPI) from Rwanda's land registry. Our team cross-checks ownership records before granting the Verified Landlord badge. This process typically takes 2–3 business days.",
    category: "landlords",
    helpful: 76,
  },
  {
    id: "faq-8",
    question: "Can I stay anonymous while browsing?",
    answer:
      "Yes. Browse all public listings without an account. To contact a landlord or request a roommate match you will need to register. Your personal details are never shared with other users without your consent.",
    category: "privacy",
    helpful: 88,
  },
  {
    id: "faq-9",
    question: "What happens if I have a dispute with a landlord or roommate?",
    answer:
      "UrugoShare has a dedicated support team for dispute resolution. File a report through your dashboard. We review conversation history, rental agreements, and ratings to mediate fairly. Persistent bad actors are removed from the platform.",
    category: "support",
    helpful: 93,
  },
  {
    id: "faq-10",
    question: "Can I list my property if I am not a student?",
    answer:
      "Absolutely. UrugoShare welcomes individual landlords, property managers, and any verified property owner in Rwanda. Complete our landlord verification process (National ID + UPI) before your listing goes live.",
    category: "landlords",
    helpful: 67,
  },
];
