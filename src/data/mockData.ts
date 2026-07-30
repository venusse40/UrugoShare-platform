// ─── Types ────────────────────────────────────────────────────────────────────

export type HousingType = "apartment" | "bungalow" | "ghetto";
export type VerificationStatus = "verified" | "pending" | "unverified";
export type Gender = "male" | "female" | "mixed";

export interface Property {
  id: string;
  title: string;
  type: HousingType;
  district: string;
  sector: string;
  nearUniversity: string;
  monthlyRent: number;
  rooms: number;
  bathrooms: number;
  roommatesNeeded: number;
  genderPreference: Gender;
  verified: boolean;
  featured: boolean;
  available: boolean;
  images: string[];
  amenities: string[];
  description: string;
  landlord: {
    name: string;
    avatar: string;
    verified: boolean;
    rating: number;
    reviewCount: number;
  };
  rating: number;
  reviewCount: number;
  postedAt: string;
}

export interface Roommate {
  id: string;
  name: string;
  avatar: string;
  university: string;
  department: string;
  yearOfStudy: number;
  budget: number;
  gender: "male" | "female";
  verified: boolean;
  compatibility: number;
  lifestyle: {
    sleepSchedule: "early" | "late" | "flexible";
    studyHabits: "quiet" | "music" | "flexible";
    cleanliness: "very-clean" | "clean" | "relaxed";
    cooking: "yes" | "sometimes" | "no";
    visitors: "often" | "occasionally" | "rarely";
    noise: "quiet" | "moderate" | "lively";
  };
  languages: string[];
  bio: string;
  lookingIn: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  university?: string;
  avatar: string;
  text: string;
  rating: number;
  type: "student" | "landlord";
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  helpful: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "match" | "message" | "booking" | "verification" | "review" | "system";
  read: boolean;
  createdAt: string;
  href?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantAvatar: string;
  participantRole: "student" | "landlord";
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  propertyTitle?: string;
  messages: Message[];
}

// ─── Properties ───────────────────────────────────────────────────────────────

export const properties: Property[] = [
  {
    id: "prop-1",
    title: "Modern 3-Bedroom Apartment near UR Huye",
    type: "apartment",
    district: "Huye",
    sector: "Tumba",
    nearUniversity: "University of Rwanda",
    monthlyRent: 180000,
    rooms: 3,
    bathrooms: 2,
    roommatesNeeded: 2,
    genderPreference: "mixed",
    verified: true,
    featured: true,
    available: true,
    images: ["/houses/kicukiro-house.jpg", "/houses/first-house.jpeg"],
    amenities: ["WiFi", "Water", "Electricity", "Security", "Kitchen", "Parking"],
    description: "Spacious and modern apartment located 5 minutes walk from UR Huye campus. Clean, well-lit rooms with reliable WiFi and 24/7 security. Perfect for serious students.",
    landlord: { name: "Jean-Pierre Habimana", avatar: "", verified: true, rating: 4.8, reviewCount: 23 },
    rating: 4.7,
    reviewCount: 18,
    postedAt: "2024-11-10",
  },
  {
    id: "prop-2",
    title: "Cozy Bungalow near AUCA Gisozi",
    type: "bungalow",
    district: "Gasabo",
    sector: "Gisozi",
    nearUniversity: "AUCA",
    monthlyRent: 120000,
    rooms: 4,
    bathrooms: 2,
    roommatesNeeded: 3,
    genderPreference: "mixed",
    verified: true,
    featured: true,
    available: true,
    images: ["/houses/nyamirambo-house.jpg", "/houses/second-house.webp"],
    amenities: ["WiFi", "Water", "Kitchen", "Garden", "Security"],
    description: "Traditional bungalow with large compound and garden. Ideal for a group of 4 students. Walking distance to AUCA and local markets.",
    landlord: { name: "Claudine Uwimana", avatar: "", verified: true, rating: 4.6, reviewCount: 15 },
    rating: 4.5,
    reviewCount: 12,
    postedAt: "2024-11-15",
  },
  {
    id: "prop-3",
    title: "Budget Single Room — Nyamirambo",
    type: "ghetto",
    district: "Nyarugenge",
    sector: "Nyamirambo",
    nearUniversity: "ULK",
    monthlyRent: 35000,
    rooms: 1,
    bathrooms: 1,
    roommatesNeeded: 0,
    genderPreference: "female",
    verified: true,
    featured: false,
    available: true,
    images: ["/houses/kimironko-house.jpg"],
    amenities: ["Water", "Electricity", "Shared Kitchen"],
    description: "Affordable self-contained room in a quiet ibipangu compound. Minutes from ULK and public transport.",
    landlord: { name: "Therese Mukamana", avatar: "", verified: true, rating: 4.3, reviewCount: 8 },
    rating: 4.2,
    reviewCount: 7,
    postedAt: "2024-11-20",
  },
  {
    id: "prop-4",
    title: "Premium Apartment — Kicukiro near CMU Africa",
    type: "apartment",
    district: "Kicukiro",
    sector: "Niboye",
    nearUniversity: "CMU Africa",
    monthlyRent: 250000,
    rooms: 2,
    bathrooms: 2,
    roommatesNeeded: 1,
    genderPreference: "mixed",
    verified: true,
    featured: true,
    available: true,
    images: ["/houses/kicukiro-house.jpg", "/houses/third-house.jpg"],
    amenities: ["WiFi", "Water", "Electricity", "Security", "Gym", "Parking", "Backup Generator"],
    description: "High-end apartment perfect for CMU Africa students. Modern finishes, reliable backup power, and a gym on premises.",
    landlord: { name: "Eric Nkurunziza", avatar: "", verified: true, rating: 4.9, reviewCount: 31 },
    rating: 4.9,
    reviewCount: 25,
    postedAt: "2024-11-05",
  },
  {
    id: "prop-5",
    title: "Shared Bungalow — Kimironko near ALU",
    type: "bungalow",
    district: "Gasabo",
    sector: "Kimironko",
    nearUniversity: "ALU",
    monthlyRent: 90000,
    rooms: 3,
    bathrooms: 1,
    roommatesNeeded: 2,
    genderPreference: "male",
    verified: false,
    featured: false,
    available: true,
    images: ["/houses/kimironko-house.jpg"],
    amenities: ["Water", "Kitchen", "WiFi"],
    description: "Affordable bungalow close to ALU campus. Three large rooms ideal for a group of male students wanting to split costs.",
    landlord: { name: "Patrick Nzeyimana", avatar: "", verified: false, rating: 4.0, reviewCount: 4 },
    rating: 4.0,
    reviewCount: 4,
    postedAt: "2024-11-22",
  },
  {
    id: "prop-6",
    title: "Self-Contained Studio — Kacyiru",
    type: "ghetto",
    district: "Gasabo",
    sector: "Kacyiru",
    nearUniversity: "University of Rwanda",
    monthlyRent: 55000,
    rooms: 1,
    bathrooms: 1,
    roommatesNeeded: 0,
    genderPreference: "mixed",
    verified: true,
    featured: false,
    available: true,
    images: ["/houses/first-house.jpeg"],
    amenities: ["WiFi", "Water", "Electricity", "Private Bathroom"],
    description: "Compact self-contained studio with private bathroom. Ideal for an independent student. Close to UR and city centre.",
    landlord: { name: "Immaculee Nzabonimpa", avatar: "", verified: true, rating: 4.4, reviewCount: 10 },
    rating: 4.4,
    reviewCount: 9,
    postedAt: "2024-11-18",
  },
];
