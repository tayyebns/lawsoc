// ─────────────────────────────────────────────────────────────
// Upcoming Events
// Add new events here. Move completed events to pastEvents.ts.
// ─────────────────────────────────────────────────────────────

export type EventCategory = "Careers" | "Skills" | "Mooting" | "Networking" | "Debating" | "Social" | "Inclusion";

export interface Event {
  id: number;
  slug: string;
  title: string;
  category: EventCategory;
  date: string;          // ISO: "2026-06-04"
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

export const upcomingEvents: Event[] = [
  {
    "id": 3,
    "slug": "mooting-masterclass-november-2026",
    "title": "Mooting Masterclass",
    "category": "Mooting",
    "date": "2026-11-18",
    "time": "4:00–6:00 PM",
    "location": "University of Birmingham",
    "registrationLink": "https://www.bcusu.com/organisation/law/",
    "description": "Step into the courtroom and develop the skills required to become a confident advocate. An interactive session on mooting and oral advocacy, in collaboration with ELSA Birmingham.",
    "fullDescription": "Step into the courtroom and develop the skills required to become a confident advocate.\n\nThe Mooting Masterclass, delivered in collaboration with ELSA Birmingham at the University of Birmingham, is an interactive session designed to strengthen your understanding of mooting and oral advocacy.\n\nThe session will cover the essential elements of effective mooting, including structuring legal submissions, presenting persuasive arguments, responding to judicial questions and developing confident courtroom advocacy. Whether you are completely new to mooting or looking to refine your existing skills, the masterclass will provide practical guidance to help you approach the moot court with greater confidence.\n\nThis session is an ideal opportunity to develop advocacy skills in a practical setting, gain insight into the expectations of a moot and prepare for future mooting competitions.\n\nThis session is MANDATORY for all participants in “The Grand Moot” on 27 November 2026.",
    "posters": [
      {
        "src": "/images/events/mooting-masterclass.jpeg",
        "alt": "Mooting Masterclass poster: 18 November 2026, 4pm–6pm, in person at the University of Birmingham."
      }
    ],
    "tags": [
      "Advocacy",
      "In Person",
      "Mandatory for Grand Moot participants"
    ],
    "featured": true,
    "collaborators": [
      {
        "name": "ELSA Birmingham"
      }
    ]
  },
  {
    "id": 4,
    "slug": "the-grand-moot-november-2026",
    "title": "The Grand Moot",
    "category": "Mooting",
    "date": "2026-11-27",
    "time": "Time to be announced",
    "location": "University of Birmingham",
    "registrationLink": "https://www.bcusu.com/organisation/law/",
    "description": "Put your advocacy skills to the test at The Grand Moot, a competitive mooting event hosted in collaboration between BCU Law & Debating Society and ELSA Birmingham at the University of Birmingham.",
    "fullDescription": "Put your advocacy skills to the test at The Grand Moot, a competitive mooting event hosted in collaboration between BCU Law & Debating Society and ELSA Birmingham at the University of Birmingham.\n\nTaking place on 27 November 2026, the competition will give participants the opportunity to apply their legal knowledge in a realistic moot court setting, presenting structured legal submissions before a panel of judges and responding to questions under pressure.\n\nCompetitors will be assessed on the quality of their legal reasoning, preparation, advocacy, presentation and ability to engage with judicial questioning. The Grand Moot is designed to challenge participants beyond written legal analysis, requiring them to think critically, argue persuasively and advocate with confidence.\n\nFollowing the Mooting Masterclass on 18 November, this competition provides the opportunity to put those skills into practice and compete for the title of The Grand Moot Champion.\n\nStay tuned to discover the panel of renowned Judges awaiting you in the courtroom!",
    "posters": [
      {
        "src": "/images/events/the-grand-moot.jpeg",
        "alt": "The Grand Moot, hosted by BCU Law & Debating Society and ELSA Birmingham."
      },
      {
        "src": "/images/events/moot-competition.jpeg",
        "alt": "Moot Competition poster: 27 November 2026, in person at the University of Birmingham."
      }
    ],
    "tags": [
      "Moot Competition",
      "Advocacy",
      "In Person"
    ],
    "featured": true,
    "collaborators": [
      {
        "name": "ELSA Birmingham"
      }
    ]
  }
];
