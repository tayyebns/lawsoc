// ─────────────────────────────────────────────────────────────
// Past Events Archive
// Move completed events here from events.ts once they have passed.
//
// Example entry (copy from events.ts and add here when done):
//
// {
//   id: 101,
//   slug: "city-law-firm-insight-evening-jun-2026",
//   title: "City Law Firm Insight Evening",
//   category: "Careers",
//   date: "2026-06-10",
//   time: "6:00 PM – 8:00 PM",
//   location: "Curzon Building, Room 305, BCU",
//   description: "...",
//   tags: ["Training Contracts", "City Law"],
// },
// ─────────────────────────────────────────────────────────────

import type { Event } from "./events";

export const pastEvents: Event[] = [
  {
    id: 2,
    slug: "south-asian-heritage-month-july-2026",
    title: "South Asians in Law: Careers, Culture & Confidence",
    category: "Inclusion",
    date: "2026-07-17",
    time: "5:00 PM",
    location: "Online (Microsoft Teams)",
    description:
      "This month we celebrate South Asian culture, history and contributions while reflecting on representation, belonging and inclusion in spaces like the legal profession. Join our relaxed online discussion led by Dora Smida (P&I Executive).",
    fullDescription:
      "South Asian Heritage Month — This month we celebrate South Asian culture, history and contributions while reflecting on representation, belonging and inclusion in spaces like the legal profession.\n\nJoin our relaxed online discussion \"South Asians in Law: Careers, Culture & Confidence\", an event led by Dora Smida (Participation & Inclusion Executive) with student-led conversations on cultural identity, career confidence and navigating law.\n\nThis event is open to South Asian students, allies and anyone interested in exploring the intersection of culture and the legal profession.\n\nDate: 17 July 2026\nTime: 5:00 PM\nPlatform: Microsoft Teams (link provided upon sign-up)\n\nSign up: https://buff.ly/HZ3LpnQ\nContact: Dora.Smida@mail.bcu.ac.uk",
    speakers: ["Dora Smida"],
    registrationLink: "https://buff.ly/HZ3LpnQ",
    tags: ["South Asian Heritage Month", "Inclusion", "Online", "All Welcome"],
    featured: true,
  },
  {
    id: 1,
    slug: "social-night-june-2026",
    title: "Social Night",
    category: "Social",
    date: "2026-06-04",
    time: "12:00 PM – 8:00 PM",
    location: "Steamhouse, CST-302, BCU",
    description:
      "An afternoon and evening of debate and gaming, co-hosted with BCU Gaming and the Student Computing Association. Two sessions under one roof, come for one or stay for both.",
    fullDescription:
      "Join BCU Law & Debating Society, BCU Gaming, and the Student Computing Association for a full afternoon and evening of two very different activities under one roof.\n\n12:00 PM – 3:00 PM: Debate. Kick off with a structured debate session open to all skill levels. Whether you've never debated before or you're a seasoned mooter, this is a relaxed and welcoming environment to sharpen your arguments and have fun doing it.\n\n3:00 PM – 8:00 PM: Gaming. Once the debate wraps up, the room transforms into a gaming session hosted by BCU Gaming. From retro classics to current favourites, it's a chance to wind down, meet people from across BCU's societies, and enjoy the afternoon.\n\nThis event is free to attend and open to all BCU students. No prior debating or gaming experience required. Just show up.",
    registrationLink: "https://www.bcusu.com/organisation/law/",
    tags: ["Debate", "Gaming", "Free Entry", "All Welcome"],
    featured: false,
    collaborators: [
      { name: "BCU Gaming",                       url: "https://www.bcusu.com/" },
      { name: "Student Computing Association",    url: "https://bcusca.org" },
    ],
  },
];
