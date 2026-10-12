// ─────────────────────────────────────────────────────────────
// Society events — keep all records here; dates determine the archive automatically.
// ─────────────────────────────────────────────────────────────

export type EventCategory =
  | "Careers"
  | "Skills"
  | "Mooting"
  | "Networking"
  | "Debating"
  | "Social"
  | "Inclusion";

export interface Event {
  id: number;
  slug: string;
  title: string;
  category: EventCategory;
  endsAt?: string; // ISO timestamp with UTC offset, when the end time is confirmed
  startsAt?: string; // ISO timestamp with UTC offset, when the start time is confirmed
  organiser?: "society" | "partner";
  partnerName?: string;
  competitionId?: string;
  registrationPending?: boolean;
  date: string; // ISO: "2026-06-04"
  time: string;
  location: string;
  description: string;
  fullDescription?: string;
  posters?: { src: string; alt: string }[];
  speakers?: string[];
  capacity?: string;
  registrationLink?: string;
  tags?: string[];
  featured?: boolean;
  collaborators?: { name: string; url?: string }[];
}

export const events: Event[] = [
  {
    id: 3,
    slug: "mooting-masterclass-november-2026",
    title: "Mooting Masterclass",
    category: "Mooting",
    date: "2026-11-18",
    startsAt: "2026-11-18T16:00:00+00:00",
    endsAt: "2026-11-18T18:00:00+00:00",
    registrationPending: true,
    time: "4:00–6:00 PM",
    location: "University of Birmingham",
    registrationLink: "https://www.bcusu.com/organisation/law/",
    description:
      "Step into the courtroom and develop the skills required to become a confident advocate. An interactive session on mooting and oral advocacy, in collaboration with ELSA Birmingham.",
    fullDescription:
      "Step into the courtroom and develop the skills required to become a confident advocate.\n\nThe Mooting Masterclass, delivered in collaboration with ELSA Birmingham at the University of Birmingham, is an interactive session designed to strengthen your understanding of mooting and oral advocacy.\n\nThe session will cover the essential elements of effective mooting, including structuring legal submissions, presenting persuasive arguments, responding to judicial questions and developing confident courtroom advocacy. Whether you are completely new to mooting or looking to refine your existing skills, the masterclass will provide practical guidance to help you approach the moot court with greater confidence.\n\nThis session is an ideal opportunity to develop advocacy skills in a practical setting, gain insight into the expectations of a moot and prepare for future mooting competitions.\n\nThis session is MANDATORY for all participants in “The Grand Moot” on 27 November 2026.",
    posters: [
      {
        src: "/images/events/mooting-masterclass.jpeg",
        alt: "Mooting Masterclass poster: 18 November 2026, 4pm–6pm, in person at the University of Birmingham.",
      },
    ],
    tags: ["Advocacy", "In Person", "Mandatory for Grand Moot participants"],
    featured: true,
    collaborators: [
      {
        name: "ELSA Birmingham",
      },
    ],
  },
  {
    id: 4,
    slug: "the-grand-moot-november-2026",
    title: "The Grand Moot",
    category: "Mooting",
    date: "2026-11-27",
    competitionId: "grand-moot-2026",
    registrationPending: true,
    time: "Time to be announced",
    location: "University of Birmingham",
    registrationLink: "https://www.bcusu.com/organisation/law/",
    description:
      "Put your advocacy skills to the test at The Grand Moot, a competitive mooting event hosted in collaboration between BCU Law & Debating Society and ELSA Birmingham at the University of Birmingham.",
    fullDescription:
      "Put your advocacy skills to the test at The Grand Moot, a competitive mooting event hosted in collaboration between BCU Law & Debating Society and ELSA Birmingham at the University of Birmingham.\n\nTaking place on 27 November 2026, the competition will give participants the opportunity to apply their legal knowledge in a realistic moot court setting, presenting structured legal submissions before a panel of judges and responding to questions under pressure.\n\nCompetitors will be assessed on the quality of their legal reasoning, preparation, advocacy, presentation and ability to engage with judicial questioning. The Grand Moot is designed to challenge participants beyond written legal analysis, requiring them to think critically, argue persuasively and advocate with confidence.\n\nFollowing the Mooting Masterclass on 18 November, this competition provides the opportunity to put those skills into practice and compete for the title of The Grand Moot Champion.\n\nStay tuned to discover the panel of renowned Judges awaiting you in the courtroom!",
    posters: [
      {
        src: "/images/events/the-grand-moot.jpeg",
        alt: "The Grand Moot, hosted by BCU Law & Debating Society and ELSA Birmingham.",
      },
      {
        src: "/images/events/moot-competition.jpeg",
        alt: "Moot Competition poster: 27 November 2026, in person at the University of Birmingham.",
      },
    ],
    tags: ["Moot Competition", "Advocacy", "In Person"],
    featured: true,
    collaborators: [
      {
        name: "ELSA Birmingham",
      },
    ],
  },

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
      'South Asian Heritage Month — This month we celebrate South Asian culture, history and contributions while reflecting on representation, belonging and inclusion in spaces like the legal profession.\n\nJoin our relaxed online discussion "South Asians in Law: Careers, Culture & Confidence", an event led by Dora Smida (Participation & Inclusion Executive) with student-led conversations on cultural identity, career confidence and navigating law.\n\nThis event is open to South Asian students, allies and anyone interested in exploring the intersection of culture and the legal profession.\n\nDate: 17 July 2026\nTime: 5:00 PM\nPlatform: Microsoft Teams (link provided upon sign-up)\n\nSign up: https://buff.ly/HZ3LpnQ\nContact: Dora.Smida@mail.bcu.ac.uk',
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
    startsAt: "2026-06-04T12:00:00+01:00",
    endsAt: "2026-06-04T20:00:00+01:00",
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
      { name: "BCU Gaming", url: "https://www.bcusu.com/" },
      { name: "Student Computing Association", url: "https://bcusca.org" },
    ],
  },
];
