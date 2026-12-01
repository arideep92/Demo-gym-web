export interface TrainingProgram {
  id: string;
  slug: string;
  title: string;
  tag: string;
  shortDescription: string;
  fullDescription: string;
  sessionFormat: string;
  idealFor: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

/**
 * Editable training programs offered by FORGE FITNESS.
 * Update descriptions, focus areas, or image paths to match a client's gym floor.
 */
export const programs: TrainingProgram[] = [
  {
    id: "strength-training",
    slug: "strength-training",
    title: "Strength Training",
    tag: "BARBELL & COMPOUND",
    shortDescription:
      "Progressive barbell and compound movement coaching designed to build raw force, joint stability, and confident technique.",
    fullDescription:
      "Built around squats, presses, hinges, and controlled accessory work. Coaches guide bar path, bracing mechanics, and sustainable load progression so you gain measurable strength without guesswork.",
    sessionFormat: "55–65 min · Guided floor blocks or open-rack programming",
    idealFor: "Beginners learning safe form and intermediate lifters chasing structured progress.",
    focusAreas: [
      "Squat, bench, deadlift & overhead mechanics",
      "Progressive overload tracking",
      "Core bracing & joint resilience",
    ],
    image: "/images/program-strength.jpg",
    imageAlt: "Loaded olympic barbell and weight plates on a dark gym floor",
  },
  {
    id: "personal-training",
    slug: "personal-training",
    title: "Personal Training",
    tag: "1-ON-1 COACHING",
    shortDescription:
      "Dedicated coaching tailored around your body mechanics, daily schedule, recovery capacity, and specific fitness goals.",
    fullDescription:
      "Work directly with a dedicated coach who structures every warm-up, working set, and progression checkpoint around your lifestyle, past injuries, and preferred training times.",
    sessionFormat: "60 min · Scheduled 1-on-1 private coaching sessions",
    idealFor: "Busy professionals, first-time gym members, and goal-specific transformations.",
    focusAreas: [
      "Individualized movement assessment",
      "Weekly accountability & form feedback",
      "Flexible scheduling around work hours",
    ],
    image: "/images/program-personal.jpg",
    imageAlt: "Personal trainer coaching an athlete during a dumbbell training session",
  },
  {
    id: "weight-loss",
    slug: "weight-loss",
    title: "Weight Loss",
    tag: "SUSTAINABLE FAT LOSS",
    shortDescription:
      "Structured resistance workouts paired with high-output conditioning and practical habit guidance to drop fat while keeping muscle.",
    fullDescription:
      "Rather than exhausting crash routines, this track balances full-body resistance training with sustainable calorie-burn conditioning and straightforward weekly activity targets.",
    sessionFormat: "45–55 min · Coach-led metabolic & strength circuits",
    idealFor: "Members seeking steady, sustainable body recomposition and higher daily energy.",
    focusAreas: [
      "Full-body metabolic resistance circuits",
      "Low-impact & high-output conditioning options",
      "Practical daily movement & habit structure",
    ],
    image: "/images/program-weightloss.jpg",
    imageAlt: "High-intensity battle rope conditioning workout in a dark fitness studio",
  },
  {
    id: "functional-fitness",
    slug: "functional-fitness",
    title: "Functional Fitness",
    tag: "ATHLETIC MOVEMENT",
    shortDescription:
      "Multi-planar kettlebell, sled, mobility, and bodyweight work built to make you faster, more agile, and durable in real life.",
    fullDescription:
      "Train movement patterns that carry over outside the gym — loaded carries, rotational core strength, sled pushes, kettlebell complexes, and athletic mobility.",
    sessionFormat: "50 min · Turf & rig group or small-pod sessions",
    idealFor: "Recreational athletes, runners, and anyone wanting dynamic everyday athleticism.",
    focusAreas: [
      "Kettlebell complexes & loaded carries",
      "Turf sled work & explosive agility",
      "Hip, shoulder & thoracic mobility",
    ],
    image: "/images/program-functional.jpg",
    imageAlt: "Athlete training with kettlebells on functional gym turf",
  },
  {
    id: "cardio-conditioning",
    slug: "cardio-conditioning",
    title: "Cardio & Conditioning",
    tag: "ENGINE & STAMINA",
    shortDescription:
      "Interval sprints, rowers, ski ergs, and aerobic base sessions engineered to elevate stamina, heart health, and work capacity.",
    fullDescription:
      "A smart mix of aerobic threshold intervals and anaerobic finishers using ergs, air bikes, and floor conditioning so your stamina grows alongside your strength.",
    sessionFormat: "40–50 min · Heart-rate & interval-paced conditioning",
    idealFor: "Anyone looking to improve cardiovascular endurance, recovery, and stamina.",
    focusAreas: [
      "Threshold pacing & interval sprints",
      "Rowing, cycling & ski-erg intervals",
      "Faster between-set recovery capacity",
    ],
    image: "/images/program-cardio.jpg",
    imageAlt: "Conditioning athlete training at high pace on gym cardio equipment",
  },
  {
    id: "muscle-building",
    slug: "muscle-building",
    title: "Muscle Building",
    tag: "HYPERTROPHY FOCUS",
    shortDescription:
      "Targeted hypertrophy splits combining free weights, cables, and controlled tempo sets for balanced muscular development.",
    fullDescription:
      "Focused upper/lower and push-pull-legs training blocks emphasizing full range of motion, mechanical tension, and deliberate tempo to build lean, symmetrical muscle.",
    sessionFormat: "60 min · Structured split programming",
    idealFor: "Lifters aiming for lean muscle mass, symmetry, and disciplined physique training.",
    focusAreas: [
      "Controlled eccentric tempo & mind-muscle focus",
      "Balanced push, pull & lower-body splits",
      "Machine, cable & free-weight variety",
    ],
    image: "/images/program-muscle.jpg",
    imageAlt: "Dumbbell hypertrophy training in dark athletic lighting",
  },
];
