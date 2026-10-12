// ─────────────────────────────────────────────────────────────
// Site Configuration
// Edit this file to update global site settings.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "BCU Law & Debating Society",
  shortName: "BCU Law",
  tagline: "Shape Your Legal Career With Us",
  description:
    "The premier student-led organisation at Birmingham City University dedicated to fostering professional excellence and commercial awareness among aspiring legal practitioners, through mock trials, networking, mooting, and more.",
  university: "Birmingham City University",
  foundedYear: 2017,

  // Primary CTA, redirects to BCU Students' Union membership page
  joinUrl: "https://www.bcusu.com/organisation/law/",

  // Contact
  email: "lawsociety@bcusu.com",

  // Social links
  social: {
    instagram: "https://www.instagram.com/bcu.lawsociety/",
    linkedin:  "https://www.linkedin.com/in/bculawsociety/",  // society page
    bcusu:     "https://www.bcusu.com/organisation/law/",
  },

  // SEO
  siteUrl: "https://bculawsociety.co.uk",
  ogImage: "/og-image.png",
} as const;
