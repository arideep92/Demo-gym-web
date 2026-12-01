export interface TestimonialItem {
  id: string;
  name: string;
  label: string;
  programTag: string;
  quote: string;
  isDemoContent: true;
}

export const testimonialsDisclaimer =
  "Sample / Demo Content — The quotes below are illustrative placeholders demonstrating layout and tone. Replace them with verified member feedback before publishing live.";

export const testimonials: TestimonialItem[] = [
  {
    id: "sample-1",
    name: "Aarav S.",
    label: "Sample Member Profile",
    programTag: "Strength Training · Pro Plan",
    quote:
      "Having clear form guidance during my first few weeks took away all the intimidation. The lifting platforms are always well-maintained and the floor never feels chaotic.",
    isDemoContent: true,
  },
  {
    id: "sample-2",
    name: "Meera K.",
    label: "Sample Member Profile",
    programTag: "Functional Fitness · Morning Batch",
    quote:
      "The 6:30 AM conditioning block keeps me consistent even during busy work weeks. Coaches pay attention to posture instead of just shouting reps.",
    isDemoContent: true,
  },
  {
    id: "sample-3",
    name: "Vikram R.",
    label: "Sample Member Profile",
    programTag: "Personal Training · Elite Plan",
    quote:
      "Structured weekly check-ins made all the difference for my consistency. Every session has a purpose and the atmosphere keeps you locked in.",
    isDemoContent: true,
  },
];
