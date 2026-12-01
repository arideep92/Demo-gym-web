export interface MembershipPlan {
  id: string;
  name: string;
  priceMonthly: string;
  billingUnit: string;
  badge?: string;
  highlighted?: boolean;
  summary: string;
  features: string[];
  ctaLabel: string;
}

export interface ComparisonRow {
  feature: string;
  basic: string | boolean;
  pro: string | boolean;
  elite: string | boolean;
}

export const pricingNote =
  "Illustrative sample prices for demonstration only. Gym owners can easily edit tier names, monthly rates, quarterly discounts, and inclusions.";

/**
 * Editable demo membership tiers (INR).
 */
export const plans: MembershipPlan[] = [
  {
    id: "basic",
    name: "Basic",
    priceMonthly: "₹999",
    billingUnit: "/month",
    summary:
      "Essential full-floor access for independent lifters building a consistent daily training habit.",
    features: [
      "Full access to strength & free-weight floor",
      "Cardio ergs & conditioning equipment",
      "Locker room & shower facilities",
      "Initial floor orientation session",
    ],
    ctaLabel: "Enquire for Basic",
  },
  {
    id: "pro",
    name: "Pro",
    priceMonthly: "₹1,499",
    billingUnit: "/month",
    badge: "MOST POPULAR",
    highlighted: true,
    summary:
      "Our balanced training tier combining open-floor access with coached group conditioning and structured check-ins.",
    features: [
      "Everything in Basic floor access",
      "Unlimited functional & conditioning group slots",
      "Monthly workout split & progress review",
      "Priority peak-hour turf & rack booking",
    ],
    ctaLabel: "Enquire for Pro",
  },
  {
    id: "elite",
    name: "Elite",
    priceMonthly: "₹2,499",
    billingUnit: "/month",
    badge: "COACHED PERFORMANCE",
    summary:
      "High-touch coaching support for members seeking personalized programming, closer trainer feedback, and flexible scheduling.",
    features: [
      "Everything in Pro membership",
      "Dedicated 1-on-1 coaching check-ins each week",
      "Customized training & habit roadmap",
      "Guest pass privileges (2 visits/month)",
    ],
    ctaLabel: "Enquire for Elite",
  },
];

export const planComparison: ComparisonRow[] = [
  {
    feature: "Strength & Free-Weight Floor",
    basic: true,
    pro: true,
    elite: true,
  },
  {
    feature: "Cardio & Conditioning Zone",
    basic: true,
    pro: true,
    elite: true,
  },
  {
    feature: "Functional Group Conditioning",
    basic: false,
    pro: true,
    elite: true,
  },
  {
    feature: "Program & Progress Review",
    basic: "Floor Intro",
    pro: "Monthly",
    elite: "Weekly 1-on-1",
  },
  {
    feature: "Custom Training Roadmap",
    basic: false,
    pro: false,
    elite: true,
  },
  {
    feature: "Guest Passes",
    basic: false,
    pro: false,
    elite: "2 / month",
  },
];
