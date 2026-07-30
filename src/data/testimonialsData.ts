import type { Testimonial } from "./mockData";

const avatarUrl = (name: string) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&bold=true`;

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Aline Mukeshimana",
    role: "Student",
    university: "University of Rwanda",
    avatar: avatarUrl("Aline Mukeshimana"),
    text: "UrugoShare saved me months of stress. I found a verified room near UR campus in three days and split rent with a compatible roommate I genuinely trust.",
    rating: 5,
    type: "student",
  },
  {
    id: "t-2",
    name: "Jean-Pierre Habimana",
    role: "Landlord",
    avatar: avatarUrl("Jean-Pierre Habimana"),
    text: "As a landlord I used to struggle finding reliable tenants. UrugoShare sends me verified, serious students and handles the agreements digitally — no hassle.",
    rating: 5,
    type: "landlord",
  },
  {
    id: "t-3",
    name: "Claudine Uwimana",
    role: "Student",
    university: "AUCA",
    avatar: avatarUrl("Claudine Uwimana"),
    text: "The roommate matching is incredible. My matched roommate and I share the same study hours, cleanliness habits, and budget. I couldn't ask for a better fit.",
    rating: 5,
    type: "student",
  },
  {
    id: "t-4",
    name: "Patrick Nzeyimana",
    role: "Student",
    university: "ALU",
    avatar: avatarUrl("Patrick Nzeyimana"),
    text: "I was almost scammed by a fake broker before finding UrugoShare. The verified badges gave me confidence and I moved in without paying any agent fees upfront.",
    rating: 5,
    type: "student",
  },
  {
    id: "t-5",
    name: "Immaculee Nzabonimpa",
    role: "Landlord",
    avatar: avatarUrl("Immaculee Nzabonimpa"),
    text: "My properties haven't been vacant for more than a week since joining UrugoShare. Student groups are organised and pay on time every single month.",
    rating: 4,
    type: "landlord",
  },
  {
    id: "t-6",
    name: "Eric Nkurunziza",
    role: "Student",
    university: "CMU Africa",
    avatar: avatarUrl("Eric Nkurunziza"),
    text: "The cost splitting calculator alone is worth it. We split rent, internet, water, and electricity perfectly every month with zero arguments between roommates.",
    rating: 5,
    type: "student",
  },
];