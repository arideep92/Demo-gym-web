export interface NavItem {
  label: string;
  href: string;
}

export interface OpeningHour {
  days: string;
  hours: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  zone: string;
  aspect: "wide" | "tall" | "square";
}

export interface SiteConfig {
  brand: {
    name: string;
    shortMark: string;
    tagline: string;
    cityPlaceholder: string;
    description: string;
  };
  demo: {
    isDemo: boolean;
    studioBrand: string;
    conceptLabel: string;
    noticeText: string;
  };
  theme: {
    background: string;
    secondaryBackground: string;
    accent: string;
    text: string;
    secondaryText: string;
  };
  seo: {
    siteUrl: string;
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  nav: NavItem[];
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    pillars: {
      title: string;
      description: string;
    }[];
    image: string;
    imageAlt: string;
  };
  gallery: GalleryItem[];
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    phoneDisplay: string;
    phoneHref: string;
    /** Digits only with country code (e.g. "919800000000") for https://wa.me/ links */
    whatsappNumber: string;
    whatsappDisplay: string;
    email: string;
    addressLines: string[];
    openingHours: OpeningHour[];
    placeholderNote: string;
  };
}

const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://forge-fitness-demo.vercel.app";

/**
 * Central business configuration for FORGE FITNESS.
 * Gym owners and ARIDRO developers can customize all brand identity,
 * contact numbers, WhatsApp destination, hours, and imagery here.
 */
export const siteConfig: SiteConfig = {
  brand: {
    name: "FORGE FITNESS",
    shortMark: "FF",
    tagline: "BUILT THROUGH DISCIPLINE.",
    cityPlaceholder: "Sample Location · India",
    description:
      "A performance-driven strength and conditioning gym built around structured coaching, purposeful equipment, and consistent daily discipline.",
  },
  demo: {
    isDemo: true,
    studioBrand: "ARIDRO",
    conceptLabel: "Demo Website 01 · Commercial Gym Concept",
    noticeText:
      "Commercial demonstration built by ARIDRO. All brand details, trainers, pricing, and testimonials shown here are customizable placeholders.",
  },
  theme: {
    background: "#090909",
    secondaryBackground: "#151515",
    accent: "#FF6B24",
    text: "#FFFFFF",
    secondaryText: "#A1A1AA",
  },
  seo: {
    siteUrl: resolvedSiteUrl,
    title: "FORGE FITNESS — Built Through Discipline | Strength & Conditioning Gym",
    description:
      "FORGE FITNESS is a modern strength, conditioning, and personal training gym concept. Explore training programs, coaching, membership plans, and enquire directly on WhatsApp.",
    keywords: [
      "Forge Fitness",
      "gym website India",
      "strength training gym",
      "personal training",
      "functional fitness",
      "fitness studio demo",
    ],
    ogImage: "/images/hero-gym.jpg",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "Programs", href: "#programs" },
    { label: "Trainers", href: "#trainers" },
    { label: "Membership", href: "#membership" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "FORGE FITNESS · BUILT THROUGH DISCIPLINE",
    headlineLine1: "FORGE YOUR",
    headlineLine2: "STRONGEST SELF.",
    supportingText:
      "More than a gym. A place to build strength, discipline and confidence.",
    primaryCta: "Explore Programs",
    secondaryCta: "Join Now",
    image: "/images/hero-gym.jpg",
    imageAlt: "Athlete preparing for barbell training inside a dark modern strength gym",
  },
  about: {
    eyebrow: "THE PHILOSOPHY",
    heading: "MORE THAN JUST TRAINING.",
    lead: "Progress is rarely accidental. It comes from showing up, respecting good technique, and surrounding yourself with people who take the work seriously.",
    paragraphs: [
      "FORGE FITNESS is designed around clean training zones, heavy free weights, functional turf, and attentive coaching — without gimmicks or overcrowded distraction.",
      "Whether you are stepping under a barbell for the first time or structuring year-round athletic conditioning, every floor zone and program is built to keep your routine focused and sustainable.",
    ],
    pillars: [
      {
        title: "Structured Coaching",
        description:
          "Clear movement progressions, posture-first cues, and realistic programming tailored to your schedule.",
      },
      {
        title: "Purpose-Built Floor",
        description:
          "Dedicated lifting platforms, calibrated plates, functional turf lanes, and conditioning ergs with room to move.",
      },
      {
        title: "Accountable Community",
        description:
          "An encouraging, no-ego training environment where beginners and experienced lifters train side by side.",
      },
    ],
    image: "/images/about-gym.jpg",
    imageAlt: "Athlete gripping a knurled barbell in a moody industrial training zone",
  },
  gallery: [
    {
      id: "zone-strength",
      src: "/images/gallery-1.jpg",
      alt: "Free weights, squat racks, and lifting platforms inside the main strength floor",
      title: "Primary Strength Floor",
      zone: "Barbells & Racks",
      aspect: "wide",
    },
    {
      id: "zone-plates",
      src: "/images/gallery-2.jpg",
      alt: "Dark steel weight plates and dumbbell racks lined along the training hall",
      title: "Free-Weight Bay",
      zone: "Dumbbells & Plates",
      aspect: "square",
    },
    {
      id: "zone-functional",
      src: "/images/gallery-3.jpg",
      alt: "Functional conditioning gear and battle ropes in dark studio lighting",
      title: "Conditioning Turf",
      zone: "Metabolic & Sled Work",
      aspect: "square",
    },
    {
      id: "zone-focus",
      src: "/images/gallery-4.jpg",
      alt: "Focused evening training session under warm overhead studio lighting",
      title: "Evening Training Culture",
      zone: "Coached Floor Hours",
      aspect: "wide",
    },
  ],
  contact: {
    eyebrow: "START YOUR ROUTINE",
    heading: "BOOK A VISIT OR ENQUIRE ON WHATSAPP.",
    subheading:
      "Have questions about floor timings, trial sessions, or coaching? Fill in your details below to launch a prefilled WhatsApp enquiry directly to our front desk.",
    phoneDisplay: "+91 98000 00000 (Demo Placeholder)",
    phoneHref: "tel:+919800000000",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919800000000",
    whatsappDisplay: "+91 98000 00000 (Demo WhatsApp)",
    email: "hello@forgefitness-demo.example",
    addressLines: [
      "Plot 42, Performance District (Sample Address)",
      "Your City — 400001, India",
    ],
    openingHours: [
      { days: "Monday – Saturday", hours: "5:30 AM – 10:30 PM" },
      { days: "Sunday", hours: "7:00 AM – 2:00 PM" },
    ],
    placeholderNote:
      "Demo notice: Phone number, WhatsApp target, email, address, and timings above are editable placeholders configured in src/config/site.ts.",
  },
};
