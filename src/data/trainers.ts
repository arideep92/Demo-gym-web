export interface TrainerProfile {
  id: string;
  name: string;
  specialty: string;
  focusTag: string;
  bio: string;
  coachingStyle: string;
  image: string;
  imageAlt: string;
  isDemoProfile: true;
}

/**
 * Fictional demo trainer profiles for commercial presentation.
 * No real certifications or credentials are fabricated; replace with
 * actual coaching team profiles when onboarding a gym client.
 */
export const trainers: TrainerProfile[] = [
  {
    id: "rohan-deshmukh",
    name: "Rohan Deshmukh",
    specialty: "Barbell Strength & Foundational Lifting",
    focusTag: "STRENGTH COACH · DEMO PROFILE",
    bio: "Fictional demo profile illustrating a lead floor coach focused on clean barbell technique, progressive overload, and helping newer lifters feel confident under heavy weights.",
    coachingStyle: "Calm cueing, technique-first progressions, structured strength blocks.",
    image: "/images/trainer-1.jpg",
    imageAlt: "Fictional demo portrait of strength trainer Rohan Deshmukh in the gym",
    isDemoProfile: true,
  },
  {
    id: "maya-dsouza",
    name: "Maya D'Souza",
    specialty: "Functional Conditioning & Fat-Loss Coaching",
    focusTag: "CONDITIONING COACH · DEMO PROFILE",
    bio: "Fictional demo profile representing a conditioning specialist who builds energetic turf sessions, kettlebell circuits, and sustainable routines for busy working schedules.",
    coachingStyle: "High-clarity pacing, posture-aware circuits, supportive accountability.",
    image: "/images/trainer-2.jpg",
    imageAlt: "Fictional demo portrait of conditioning coach Maya D'Souza in the studio",
    isDemoProfile: true,
  },
  {
    id: "kabir-malhotra",
    name: "Kabir Malhotra",
    specialty: "Hypertrophy & Mobility Programming",
    focusTag: "HYPERTROPHY COACH · DEMO PROFILE",
    bio: "Fictional demo profile showcasing a physique and mobility coach who pairs controlled hypertrophy splits with joint-friendly warm-ups for long-term consistency.",
    coachingStyle: "Tempo-driven hypertrophy, balanced splits, practical mobility drills.",
    image: "/images/trainer-3.jpg",
    imageAlt: "Fictional demo portrait of hypertrophy trainer Kabir Malhotra beside weight racks",
    isDemoProfile: true,
  },
];
