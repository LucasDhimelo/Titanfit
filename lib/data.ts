import {
  Dumbbell,
  HeartPulse,
  Users,
  Clock,
  Trophy,
  Apple,
  Flame,
  Activity,
  Timer,
  Zap,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const BRAND = "TITAN FIT";

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Classes", href: "#classes" },
  { label: "Trainers", href: "#trainers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const MARQUEE_WORDS = [
  "Strength",
  "Power",
  "Discipline",
  "No Excuses",
  "Endurance",
  "Grind",
  "Hustle",
  "Beast Mode",
];

export type Stat = { value: number; suffix: string; label: string };

export const STATS: Stat[] = [
  { value: 5200, suffix: "+", label: "Active Members" },
  { value: 42, suffix: "", label: "Expert Coaches" },
  { value: 120, suffix: "+", label: "Weekly Classes" },
  { value: 12, suffix: "", label: "Years of Grind" },
];

export type Feature = { icon: LucideIcon; title: string; desc: string };

export const FEATURES: Feature[] = [
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    desc: "Top-tier machines and free weights from the brands the pros trust — always maintained, never crowded.",
  },
  {
    icon: Users,
    title: "Elite Coaching",
    desc: "Certified trainers who build personalized programs and push you past every plateau.",
  },
  {
    icon: Clock,
    title: "Open 24/7",
    desc: "Early grind or midnight pump — the doors never close, so your routine never breaks.",
  },
  {
    icon: HeartPulse,
    title: "Recovery Zone",
    desc: "Sauna, ice baths, and mobility space to recover faster and train harder tomorrow.",
  },
  {
    icon: Apple,
    title: "Nutrition Plans",
    desc: "Dialed-in meal strategies and macro coaching to fuel results you can actually see.",
  },
  {
    icon: Trophy,
    title: "Proven Results",
    desc: "Thousands of transformations and counting. Your goals aren't a maybe — they're a plan.",
  },
];

export type GymClass = {
  name: string;
  desc: string;
  image: string;
  duration: string;
  intensity: string;
  icon: LucideIcon;
};

export const CLASSES: GymClass[] = [
  {
    name: "Strength",
    desc: "Build raw power with progressive barbell and compound lifting.",
    image: "/images/class-strength.jpg",
    duration: "60 min",
    intensity: "High",
    icon: Dumbbell,
  },
  {
    name: "HIIT",
    desc: "Explosive interval circuits that torch calories long after you leave.",
    image: "/images/class-hiit.jpg",
    duration: "45 min",
    intensity: "Extreme",
    icon: Flame,
  },
  {
    name: "CrossFit",
    desc: "Functional, high-energy WODs that build a body ready for anything.",
    image: "/images/class-crossfit.jpg",
    duration: "60 min",
    intensity: "Extreme",
    icon: Zap,
  },
  {
    name: "Boxing",
    desc: "Footwork, combos, and conditioning to fight fit and feel unstoppable.",
    image: "/images/class-boxing.jpg",
    duration: "50 min",
    intensity: "High",
    icon: Activity,
  },
  {
    name: "Yoga & Mobility",
    desc: "Restore, stretch, and bulletproof your joints for the long game.",
    image: "/images/class-yoga.jpg",
    duration: "55 min",
    intensity: "Low",
    icon: Sparkles,
  },
  {
    name: "Cardio Burn",
    desc: "Endurance-driven sessions to build a stronger, leaner engine.",
    image: "/images/class-cardio.jpg",
    duration: "40 min",
    intensity: "Medium",
    icon: Timer,
  },
];

export type Trainer = {
  name: string;
  role: string;
  image: string;
  socials: { twitter: string; instagram: string; youtube: string };
};

export const TRAINERS: Trainer[] = [
  {
    name: "Sofia Reyes",
    role: "Head Strength Coach",
    image: "/images/trainer-1.jpg",
    socials: { twitter: "#", instagram: "#", youtube: "#" },
  },
  {
    name: "Marcus Cole",
    role: "Conditioning Specialist",
    image: "/images/trainer-4.jpg",
    socials: { twitter: "#", instagram: "#", youtube: "#" },
  },
  {
    name: "Elena Frost",
    role: "Mobility & Yoga Lead",
    image: "/images/trainer-2.jpg",
    socials: { twitter: "#", instagram: "#", youtube: "#" },
  },
  {
    name: "Nadia Khan",
    role: "Personal Trainer",
    image: "/images/trainer-3.jpg",
    socials: { twitter: "#", instagram: "#", youtube: "#" },
  },
];

export type Plan = {
  name: string;
  price: number;
  period: string;
  tagline: string;
  features: string[];
  highlighted?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Basic",
    price: 29,
    period: "/mo",
    tagline: "Everything you need to get moving.",
    features: [
      "Full gym floor access",
      "Locker & shower rooms",
      "2 group classes / week",
      "Mobile app workouts",
    ],
  },
  {
    name: "Pro",
    price: 59,
    period: "/mo",
    tagline: "For the committed. Most popular.",
    highlighted: true,
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "1 PT session / month",
      "Recovery zone access",
      "Nutrition starter plan",
    ],
  },
  {
    name: "Elite",
    price: 99,
    period: "/mo",
    tagline: "All access, fully coached.",
    features: [
      "Everything in Pro",
      "4 PT sessions / month",
      "Custom nutrition coaching",
      "Priority class booking",
      "Guest passes included",
    ],
  },
];

export const GALLERY: { src: string; alt: string }[] = [
  { src: "/images/gallery-1.jpg", alt: "Gym training floor" },
  { src: "/images/gallery-2.jpg", alt: "Member working out" },
  { src: "/images/gallery-3.jpg", alt: "Strength session" },
  { src: "/images/gallery-4.jpg", alt: "Functional training" },
  { src: "/images/gallery-5.jpg", alt: "Conditioning workout" },
  { src: "/images/gallery-6.jpg", alt: "Weight training" },
  { src: "/images/gallery-7.jpg", alt: "Athlete lifting" },
  { src: "/images/gallery-8.jpg", alt: "Gym equipment" },
];

export type Testimonial = {
  name: string;
  role: string;
  image: string;
  rating: number;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Jake Turner",
    role: "Member for 2 years",
    image: "/images/trainer-4.jpg",
    rating: 5,
    quote:
      "Dropped 40 lbs and hit my first 400 lb deadlift. The coaches actually care about your progress — this place changed my life.",
  },
  {
    name: "Priya Nair",
    role: "Member for 8 months",
    image: "/images/trainer-1.jpg",
    rating: 5,
    quote:
      "The energy here is unreal. I went from dreading workouts to counting down the hours until my next class. Best decision ever.",
  },
  {
    name: "Diego Alvarez",
    role: "Member for 3 years",
    image: "/images/trainer-3.jpg",
    rating: 5,
    quote:
      "Open 24/7 fits my chaotic schedule, the equipment is spotless, and I'm in the best shape of my life. Can't recommend it enough.",
  },
];
