// ─────────────────────────────────────────────────────────────
// Society Statistics
// Update these figures each academic year.
// ─────────────────────────────────────────────────────────────

export interface Stat {
  value: string;
  label: string;
  description?: string;
}

export const societyStats: Stat[] = [
  {
    value: "300+",
    label: "Active Members",
    description: "Students across all year groups",
  },
  {
    value: "40+",
    label: "Events Hosted",
    description: "Since our founding in 2017",
  },
  {
    value: "25+",
    label: "Industry Partners",
    description: "Law firms and organisations",
  },
  {
    value: "10+",
    label: "Competitions",
    description: "Mooting, negotiation and more",
  },
];
