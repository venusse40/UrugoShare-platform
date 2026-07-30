import type { Notification, Conversation } from "./mockData";

// ─── Stats ─────────────────────────────────────────────────────────────────────

export const stats = [
  { value: "100,000+", label: "Students across Rwanda", sublabel: "Eligible user base" },
  { value: "50%+", label: "Average rent savings", sublabel: "Compared to solo renting" },
  { value: "3", label: "Housing categories", sublabel: "Apartments, Bungalows, Ghettos" },
  { value: "100%", label: "Verified landlords", sublabel: "NID + UPI checked" },
];

// ─── Pricing Plans ─────────────────────────────────────────────────────────────

export const pricingPlans = [
  {
    id: "free",
    name: "Free",
    price: 0,
    period: "forever",
    description: "Everything you need to get started finding housing in Rwanda.",
    features: [
      "Browse all verified listings",
      "Basic roommate matching",
      "Save up to 3 listings",
      "View landlord contact info",
      "Cost splitting calculator",
      "Student profile (unverified)",
    ],
    notIncluded: [
      "Priority listing placement",
      "Advanced compatibility filters",
      "Unlimited saved listings",
      "In-app messaging",
      "Verified student badge",
    ],
    cta: "Get Started Free",
    ctaHref: "/get-started",
    highlight: false,
    badge: null as string | null,
  },
  {
    id: "student",
    name: "Student",
    price: 2000,
    period: "month",
    description: "Full access for students who are serious about finding the right home.",
    features: [
      "Everything in Free",
      "Verified student badge",
      "Unlimited saved listings",
      "In-app messaging (unlimited)",
      "Advanced roommate filters",
      "Priority support",
      "Digital rental agreements",
      "Early access to new listings",
    ],
    notIncluded: [] as string[],
    cta: "Start 7-Day Free Trial",
    ctaHref: "/get-started?plan=student",
    highlight: true,
    badge: "Most Popular" as string | null,
  },
  {
    id: "landlord",
    name: "Landlord",
    price: 5000,
    period: "month",
    description: "For property owners who want verified tenants and fewer vacancies.",
    features: [
      "List up to 5 properties",
      "Verified landlord badge",
      "Direct group booking tools",
      "Tenant analytics dashboard",
      "In-app messaging",
      "Priority listing placement",
      "Digital lease management",
      "Two-way rating system",
    ],
    notIncluded: [] as string[],
    cta: "Start Listing",
    ctaHref: "/get-started?plan=landlord",
    highlight: false,
    badge: null as string | null,
  },
];

// ─── Notifications ─────────────────────────────────────────────────────────────

export const notifications: Notification[] = [
  {
    id: "n-1",
    title: "New Roommate Match!",
    message: "Aline Mukeshimana (96% compatibility) is looking in your area.",
    type: "match",
    read: false,
    createdAt: "2024-11-25T09:00:00Z",
    href: "/roommate-matching",
  },
  {
    id: "n-2",
    title: "Verification Approved",
    message: "Your student ID has been verified. You now have full platform access.",
    type: "verification",
    read: false,
    createdAt: "2024-11-24T14:30:00Z",
  },
  {
    id: "n-3",
    title: "New Message",
    message: "Jean-Pierre Habimana replied to your enquiry about the Huye apartment.",
    type: "message",
    read: true,
    createdAt: "2024-11-24T11:00:00Z",
    href: "/messages",
  },
  {
    id: "n-4",
    title: "Booking Request",
    message: "Your booking request for the Kicukiro apartment is under review.",
    type: "booking",
    read: true,
    createdAt: "2024-11-23T08:00:00Z",
  },
  {
    id: "n-5",
    title: "New Review",
    message: "Claudine left a 5-star review on your profile.",
    type: "review",
    read: true,
    createdAt: "2024-11-22T16:00:00Z",
  },
];

// ─── Conversations ─────────────────────────────────────────────────────────────

export const conversations: Conversation[] = [
  {
    id: "conv-1",
    participantName: "Jean-Pierre Habimana",
    participantAvatar: "/team/jean-pierre.jpg",
    participantRole: "landlord",
    lastMessage: "Yes, the room is still available. When would you like to visit?",
    lastMessageAt: "2024-11-25T10:30:00Z",
    unreadCount: 2,
    propertyTitle: "Modern 3-Bedroom Apartment near UR Huye",
    messages: [
      {
        id: "m-1",
        senderId: "user",
        senderName: "Me",
        senderAvatar: "/team/user.jpg",
        text: "Hello, I'm interested in the 3-bedroom apartment near UR Huye. Is it still available?",
        createdAt: "2024-11-25T09:00:00Z",
        read: true,
      },
      {
        id: "m-2",
        senderId: "jp",
        senderName: "Jean-Pierre Habimana",
        senderAvatar: "/team/jean-pierre.jpg",
        text: "Yes, the room is still available. When would you like to visit?",
        createdAt: "2024-11-25T10:30:00Z",
        read: false,
      },
    ],
  },
  {
    id: "conv-2",
      participantName: "Aline Mukeshimana",
      participantAvatar: "/team/aline.jpg",
      participantRole: "student",
    lastMessage: "I'm also looking for a roommate near UR. Let's connect!",
    lastMessageAt: "2024-11-24T15:00:00Z",
    unreadCount: 1,
    messages: [
      {
        id: "m-3",
        senderId: "aline",
        senderName: "Aline Mukeshimana",
        senderAvatar: "/team/aline.jpg",
        text: "Hi! I saw your profile on roommate matching. I'm also looking for a roommate near UR. Let's connect!",
        createdAt: "2024-11-24T15:00:00Z",
        read: false,
      },
    ],
  },
];
