// ─────────────────────────────────────────────────────────────
// Member Testimonials
// Add, remove or edit testimonials here.
// ─────────────────────────────────────────────────────────────

export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  year: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "BCU Law & Debating Society gave me opportunities I never thought possible as a first-year student. The insight evenings and networking events connected me directly with lawyers who are now mentoring me.",
    name: "Amelia R.",
    year: "Third Year LLB Student",
  },
  {
    id: 2,
    quote:
      "The CVs & Applications workshop helped me secure a training contract interview within months. The guidance was at a level you'd expect from a careers service, not a student society.",
    name: "James K.",
    year: "Final Year LLB Student",
  },
  {
    id: 3,
    quote:
      "As an international student, I wasn't sure where to start with my legal career in the UK. The society made everything feel accessible, the committee genuinely care about your success.",
    name: "Sarah M.",
    year: "Second Year LLB Student",
  },
  {
    id: 4,
    quote:
      "Competing in my first mock trial was nerve-wracking, but the coaching and support from the committee made it one of the most valuable experiences of my degree. I'd do it again in a heartbeat.",
    name: "Daniel O.",
    year: "Second Year LLB Student",
  },
  {
    id: 5,
    quote:
      "I joined for the social events but stayed for the professional development. The commercial awareness sessions genuinely changed how I approach my studies and job applications.",
    name: "Priya S.",
    year: "Final Year LLB Student",
  },
];
