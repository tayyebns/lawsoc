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
    time: "4:00–6:00 PM",
    location: "University of Birmingham",
    registrationLink: "https://luma.com/0ewuo2rn",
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
    startsAt: "2026-11-27T14:00:00+00:00",
    endsAt: "2026-11-27T18:00:00+00:00",
    competitionId: "grand-moot-2026",
    registrationPending: true,
    time: "2:00–6:00 PM",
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
  {
    "id": 5,
    "slug": "law-101-taster-september-2026",
    "title": "Law 101: Give It a Go Taster Session",
    "category": "Skills",
    "date": "2026-09-21",
    "time": "5:00–7:00 pm",
    "location": "Curzon Building, C0382",
    "description": "An introductory Law 101 taster session from BCU Law & Debating Society, advertised with the themes “Learn, Debate, Grow”.",
    "tags": [
      "Taster Session",
      "In Person"
    ],
    "startsAt": "2026-09-21T17:00:00+01:00",
    "endsAt": "2026-09-21T19:00:00+01:00"
  },
  {
    "id": 6,
    "slug": "debate-negotiation-101-september-2026",
    "title": "Debate & Negotiation 101",
    "category": "Debating",
    "date": "2026-09-22",
    "time": "Time not recorded",
    "location": "Location not recorded",
    "description": "A workshop for beginners and experienced participants, focused on building skills, gaining confidence and making an impact through debate and negotiation.",
    "tags": [
      "Workshop",
      "Debating",
      "Negotiation"
    ]
  },
  {
    "id": 7,
    "slug": "mooting-101-september-2026",
    "title": "Mooting 101",
    "category": "Mooting",
    "date": "2026-09-23",
    "time": "5:00–7:00 pm",
    "location": "Curzon Building",
    "description": "An introductory mooting session covering research, structure, delivery and confidence. The poster’s invitation: “Don’t act like an advocate, be one!”",
    "tags": [
      "Workshop",
      "Advocacy",
      "In Person"
    ],
    "startsAt": "2026-09-23T17:00:00+01:00",
    "endsAt": "2026-09-23T19:00:00+01:00"
  },
  {
    "id": 8,
    "slug": "debate-season-1-round-1-in-person-2026",
    "title": "Debate Season 1, Round 1: Legalise the Sale of Human Organs (In Person)",
    "category": "Debating",
    "date": "2026-09-29",
    "time": "Time not recorded",
    "location": "Venue not recorded",
    "description": "Season 1, Round 1. Motion: “This House Would Legalise the Sale of Human Organs”. This round offered an in-person session and an online session on separate dates.",
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Round 1",
      "In Person"
    ]
  },
  {
    "id": 9,
    "slug": "debate-season-1-round-1-online-2026",
    "title": "Debate Season 1, Round 1: Legalise the Sale of Human Organs (Online)",
    "category": "Debating",
    "date": "2026-10-01",
    "time": "Time not recorded",
    "location": "Online (platform not recorded)",
    "description": "Season 1, Round 1. Motion: “This House Would Legalise the Sale of Human Organs”. This round offered an in-person session and an online session on separate dates.",
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Round 1",
      "Online"
    ]
  },
  {
    "id": 10,
    "slug": "debate-season-1-round-2-in-person-2026",
    "title": "Debate Season 1, Round 2: Make Infidelity a Criminal Offence (In Person)",
    "category": "Debating",
    "date": "2026-10-06",
    "time": "Time not recorded",
    "location": "Venue not recorded",
    "description": "Season 1, Round 2. Motion: “This House Would Make Infidelity a Criminal Offence”. This round offered an in-person session and an online session on separate dates.",
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Round 2",
      "In Person"
    ]
  },
  {
    "id": 11,
    "slug": "debate-season-1-round-2-online-2026",
    "title": "Debate Season 1, Round 2: Make Infidelity a Criminal Offence (Online)",
    "category": "Debating",
    "date": "2026-10-08",
    "time": "Time not recorded",
    "location": "Online (platform not recorded)",
    "description": "Season 1, Round 2. Motion: “This House Would Make Infidelity a Criminal Offence”. This round offered an in-person session and an online session on separate dates.",
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Round 2",
      "Online"
    ]
  },
  {
    "id": 12,
    "slug": "debate-season-1-round-3-in-person-2026",
    "title": "Debate Season 1, Round 3: The UK’s Parliamentary Monarchy System Is Outdated (In Person)",
    "category": "Debating",
    "date": "2026-10-13",
    "time": "Time not recorded",
    "location": "Venue not recorded",
    "description": "Season 1, Round 3. Motion: “This House Believes that the UK’s Parliamentary monarchy system is outdated”. This round offered an in-person session and an online session on separate dates.",
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Round 3",
      "In Person"
    ]
  },
  {
    "id": 13,
    "slug": "debate-season-1-round-3-online-2026",
    "title": "Debate Season 1, Round 3: The UK’s Parliamentary Monarchy System Is Outdated (Online)",
    "category": "Debating",
    "date": "2026-10-15",
    "time": "Time not recorded",
    "location": "Online (platform not recorded)",
    "description": "Season 1, Round 3. Motion: “This House Believes that the UK’s Parliamentary monarchy system is outdated”. This round offered an in-person session and an online session on separate dates.",
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Round 3",
      "Online"
    ]
  },
  {
    "id": 14,
    "slug": "linkedin-masterclass-october-2026",
    "title": "LinkedIn Masterclass",
    "category": "Careers",
    "date": "2026-10-05",
    "time": "5:30–7:00 pm",
    "location": "STEAMhouse, Room CST213",
    "description": "A BCU Computing Society careers workshop on building a professional LinkedIn profile, from headshot to headline, presenting skills and experience and increasing visibility.",
    "organiser": "partner",
    "partnerName": "BCU Computing Society",
    "tags": [
      "Careers Workshop",
      "LinkedIn"
    ],
    "startsAt": "2026-10-05T17:30:00+01:00",
    "endsAt": "2026-10-05T19:00:00+01:00"
  },
  {
    "id": 15,
    "slug": "cv-cover-letter-masterclass-october-2026",
    "title": "CV and Cover Letter Masterclass",
    "category": "Careers",
    "date": "2026-10-16",
    "time": "5:30–7:00 pm",
    "location": "STEAMhouse",
    "description": "A CV and cover letter masterclass from BCU Computing Society, advertised with the theme “Make your first impression count”.",
    "organiser": "partner",
    "partnerName": "BCU Computing Society",
    "tags": [
      "Careers Workshop",
      "CVs",
      "Cover Letters"
    ],
    "startsAt": "2026-10-16T17:30:00+01:00",
    "endsAt": "2026-10-16T19:00:00+01:00"
  },
  {
    "id": 16,
    "slug": "mooting-season-1-round-1-october-2026",
    "title": "Mooting Competition: Season 1, Round 1 — Contract Law",
    "category": "Mooting",
    "date": "2026-10-07",
    "time": "Time not recorded",
    "location": "Venue not recorded",
    "description": "The first round of the society’s Season 1 mooting competition, covering Contract Law. Round 1 final scores are available in the competition record.",
    "competitionId": "mooting-season-1-2026",
    "tags": [
      "Round 1",
      "In Person"
    ]
  },
  {
    "id": 17,
    "slug": "debate-season-1-round-4-in-person-2026",
    "title": "Debate Season 1, Round 4: Software Piracy and Game Affordability (In Person)",
    "category": "Debating",
    "date": "2026-10-20",
    "time": "Time to be confirmed",
    "location": "Venue to be confirmed",
    "description": "Season 1, Round 4. Motion: “This House Believes that software piracy is justified when developers make games unaffordable.” Choose between the in-person session on 20 October and the online session on 22 October. Prepare, research and argue: your voice matters.",
    "registrationPending": true,
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Round 4",
      "In Person"
    ],
    "fullDescription": "Season 1, Round 4.\n\nMotion: “This House Believes that software piracy is justified when developers make games unaffordable.”\n\nThe same motion is offered on two dates: Tuesday 20 October in person and Thursday 22 October online.\n\nRegistration: the promotional poster directs students to the society’s link in bio. The registration link will be added once confirmed."
  },
  {
    "id": 18,
    "slug": "debate-season-1-round-4-online-2026",
    "title": "Debate Season 1, Round 4: Software Piracy and Game Affordability (Online)",
    "category": "Debating",
    "date": "2026-10-22",
    "time": "Time to be confirmed",
    "location": "Online (platform to be confirmed)",
    "description": "Season 1, Round 4. Motion: “This House Believes that software piracy is justified when developers make games unaffordable.” Choose between the in-person session on 20 October and the online session on 22 October. Prepare, research and argue: your voice matters.",
    "registrationPending": true,
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Round 4",
      "Online"
    ],
    "fullDescription": "Season 1, Round 4.\n\nMotion: “This House Believes that software piracy is justified when developers make games unaffordable.”\n\nThe same motion is offered on two dates: Tuesday 20 October in person and Thursday 22 October online.\n\nRegistration: the promotional poster directs students to the society’s link in bio. The registration link will be added once confirmed."
  },
  {
    "id": 19,
    "slug": "mooting-season-1-round-2-october-2026",
    "title": "Mooting Competition: Season 1, Round 2 — Criminal Law",
    "category": "Mooting",
    "date": "2026-10-21",
    "time": "16:00–20:00",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Season 1, Round 2 of the mooting competition. Case: Criminal Law — Fraud by Misrepresentation.",
    "competitionId": "mooting-season-1-2026",
    "tags": [
      "Round 2",
      "Criminal Law",
      "In Person",
      "Open to all BCU students"
    ],
    "startsAt": "2026-10-21T16:00:00+01:00",
    "endsAt": "2026-10-21T20:00:00+01:00",
    "registrationLink": "https://luma.com/s970elfb"
  },
  {
    "id": 20,
    "slug": "public-speaking-workshop-october-2026",
    "title": "Give It a Go: Public Speaking Workshop",
    "category": "Skills",
    "date": "2026-10-22",
    "time": "17:00–19:00",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Become a confident speaker at this Give It a Go workshop. Public speaking is a skill, not a talent.",
    "tags": [
      "Workshop",
      "Public Speaking",
      "In Person"
    ],
    "startsAt": "2026-10-22T17:00:00+01:00",
    "endsAt": "2026-10-22T19:00:00+01:00",
    "registrationLink": "https://luma.com/0jqw78fq",
    "speakers": [
      "Maryam Ahmed"
    ],
    "fullDescription": "Public Speaking for Beginners led by Maryam Ahmed | Head of Development at BCU Law & Debating Society.\nThis workshop will explore the skills to turn your speech into a compelling argument worth listening to.\nWhether you want to develop or practice your skills, sharpen your delivery or learn to command a room, this is the workshop for you."
  },
  {
    "id": 21,
    "slug": "black-history-month-policing-justice-october-2026",
    "title": "Honouring Our Communities: Bridging the Gap Between Policing, Justice, and Black British Lives",
    "category": "Inclusion",
    "date": "2026-10-21",
    "time": "4:00–8:00 pm",
    "location": "Venue to be confirmed",
    "description": "An interactive Black History Month panel and workshop hosted by Birmingham City University in partnership with local police leadership, exploring policing, justice and Black British lives.",
    "registrationPending": true,
    "organiser": "partner",
    "partnerName": "Birmingham City University",
    "collaborators": [
      {
        "name": "Local police leadership"
      }
    ],
    "tags": [
      "Black History Month",
      "Panel",
      "Workshop"
    ],
    "fullDescription": "Birmingham City University is partnering with local police leadership to host an interactive panel and workshop for Black History Month, under the theme “Honouring Our Communities”.\n\nThe event explores the past, present and future of the Black community, offering an opportunity to gain insight into policing in Birmingham, ask challenging questions and recognise the contributions of Black officers and staff. It may be particularly relevant to law students interested in criminal justice, policing, equality and the relationship between communities and the justice system.\n\nFind the event: search Eventbrite for the BCU Black History Month policing event. The registration link and venue will be added once confirmed.",
    "startsAt": "2026-10-21T16:00:00+01:00",
    "endsAt": "2026-10-21T20:00:00+01:00"
  },
  {
    "id": 22,
    "slug": "bpp-bar-criminal-law-insight-october-2026",
    "title": "BPP Bar Practice Area Insight: Criminal Law",
    "category": "Careers",
    "date": "2026-10-22",
    "time": "6:00–7:00 pm",
    "location": "Online",
    "description": "Hear from experienced barristers about criminal law practice in the first session of BPP’s Bar Practice Area Insight Series, designed to help aspiring barristers explore their interests and potential career paths.",
    "registrationPending": true,
    "organiser": "partner",
    "partnerName": "BPP",
    "tags": [
      "Barrister Careers",
      "Criminal Law",
      "Online"
    ],
    "fullDescription": "Interested in qualifying as a barrister? BPP’s Bar Practice Area Insight Series gives students the opportunity to hear from experienced barristers and learn about work in different areas of practice.\n\nThe criminal law session is the first in a series designed to help aspiring barristers explore their interests and potential career paths. Further advertised sessions cover Family Law and Court of Protection on 29 October and Chancery and Commercial Law on 5 November.\n\nRegistration: a free ticket is advertised through Eventbrite under “Criminal Law Practice Area Insight”. The registration link will be added once confirmed.",
    "startsAt": "2026-10-22T18:00:00+01:00",
    "endsAt": "2026-10-22T19:00:00+01:00"
  },
  {
    "id": 23,
    "slug": "sikhs-in-law-gameshow-october-2026",
    "title": "Sikhs in Law Gameshow Night",
    "category": "Social",
    "date": "2026-10-23",
    "time": "5:30 pm",
    "location": "The Hive, Curzon Building",
    "description": "Represent the society, meet the wider legal community and take part in a gameshow night, with a chance to win a one-to-one session with a legal professional.",
    "registrationPending": true,
    "organiser": "partner",
    "partnerName": "BCU Sikhs in Law",
    "speakers": [
      "Armaanpreet Singh"
    ],
    "competitionId": "debate-season-1-2026",
    "tags": [
      "Networking",
      "Gameshow",
      "Speed Debate"
    ],
    "fullDescription": "An opportunity to represent the society, engage with the wider legal community and develop your professional profile. Participants have the chance to win an exclusive one-to-one session with a legal professional.\n\nOur President, Armaanpreet Singh, will host an impromptu speed-debate round. Participants can earn bonus points towards the Debate Season 1 leaderboard, calculated on a weighted-index basis. The calculation and any earned points will be published once verified results are supplied.\n\nRegistration: check Instagram account BCUSIKHSINLAW for details. The registration link will be added once confirmed.",
    "startsAt": "2026-10-23T17:30:00+01:00"
  },
  {
    "id": 24,
    "slug": "bpp-solicitor-family-law-insight-october-2026",
    "title": "BPP Solicitor Practice Area Insight: Family Law",
    "category": "Careers",
    "date": "2026-10-28",
    "time": "12:30 pm",
    "location": "Online",
    "description": "Explore family law through BPP’s solicitor insight series and hear from practising solicitors about their work and experiences. Learn about family law as a potential career path and the realities of practice.",
    "registrationPending": true,
    "organiser": "partner",
    "partnerName": "BPP",
    "tags": [
      "Solicitor Careers",
      "Family Law",
      "Online"
    ],
    "fullDescription": "Explore family law through BPP’s solicitor insight series and hear from practising solicitors about their work and experiences.\n\nThis session is an opportunity to learn more about family law as a potential career path and gain a better understanding of the realities of practice.\n\nRegistration: check BPP or All About Law for the dedicated family law registration page. The registration link will be added once confirmed.",
    "startsAt": "2026-10-28T12:30:00+00:00"
  },
  {
    "id": 25,
    "slug": "halloween-masquerade-october-2026",
    "title": "Halloween Night",
    "category": "Social",
    "date": "2026-10-30",
    "time": "17:00–20:00",
    "location": "Venue to be confirmed",
    "description": "A Halloween social with gaming, refreshments, karaoke, a movie, an award ceremony and society stalls. Halloween attire and masquerade.",
    "tags": [
      "Halloween",
      "Masquerade",
      "Social"
    ],
    "fullDescription": "BCU Law & Debating Society presents Halloween Night, with gaming, refreshments, karaoke, a movie, an award ceremony and various society stalls. Halloween attire and masquerade.\n\nVenue to be confirmed.",
    "startsAt": "2026-10-30T17:00:00+00:00",
    "endsAt": "2026-10-30T20:00:00+00:00",
    "registrationLink": "https://luma.com/suveahpg"
  },
  {
    "id": 26,
    "slug": "bpp-bar-family-court-protection-october-2026",
    "title": "BPP Bar Practice Area Insight: Family Law and Court of Protection",
    "category": "Careers",
    "date": "2026-10-29",
    "time": "Time to be confirmed",
    "location": "Format to be confirmed",
    "description": "An advertised further session in BPP’s Bar Practice Area Insight Series, covering Family Law and Court of Protection. Session time, format and registration details are awaiting confirmation.",
    "registrationPending": true,
    "organiser": "partner",
    "partnerName": "BPP",
    "tags": [
      "Barrister Careers",
      "Family Law",
      "Court of Protection"
    ]
  },
  {
    "id": 27,
    "slug": "bpp-bar-chancery-commercial-november-2026",
    "title": "BPP Bar Practice Area Insight: Chancery and Commercial Law",
    "category": "Careers",
    "date": "2026-11-05",
    "time": "Time to be confirmed",
    "location": "Format to be confirmed",
    "description": "An advertised further session in BPP’s Bar Practice Area Insight Series, covering Chancery and Commercial Law. Session time, format and registration details are awaiting confirmation.",
    "registrationPending": true,
    "organiser": "partner",
    "partnerName": "BPP",
    "tags": [
      "Barrister Careers",
      "Chancery",
      "Commercial Law"
    ]
  },
  {
    "id": 28,
    "slug": "debate-season-1-round-5-2026",
    "title": "Debate Season 1 | Round 5",
    "category": "Debating",
    "date": "2026-10-27",
    "startsAt": "2026-10-27T17:00:00+00:00",
    "endsAt": "2026-10-27T20:00:00+00:00",
    "time": "17:00–20:00",
    "registrationLink": "https://luma.com/qgv7ncr1",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Round 5 of the society’s first debate season. Motions: “This House believes that Riots are justified when all other peaceful avenues of resistance are exhausted” and “This House Believes that University is a SCAM!”. Scores (after moderation) are available in the competition record.",
    "tags": [
      "In Person"
    ],
    "competitionId": "debate-season-1-2026"
  },
  {
    "id": 29,
    "slug": "book-club-october-2026",
    "title": "Book Club",
    "category": "Social",
    "date": "2026-10-28",
    "startsAt": "2026-10-28T17:00:00+00:00",
    "endsAt": "2026-10-28T19:00:00+00:00",
    "time": "17:00–19:00",
    "registrationLink": "https://luma.com/rf39uzim",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Bring a favourite book and join Maryam Ahmed for recommendations and discussion across every genre.",
    "tags": [
      "In Person"
    ],
    "speakers": [
      "Maryam Ahmed"
    ],
    "fullDescription": "Law & Debating Society presents Book Club led by Maryam Ahmed | Head of Development.\nONE ROOM | MANY BOOKS!\nWhether you’re bringing a beloved favourite, an underrated gem, or the book you just can’t stop thinking about, come along for a cosy book club session filled with stories, recommendations, and lively discussion! From fantasy to romance, thrillers to non-fiction, every book has a story worth sharing.\nBring a book, bring your opinions, and leave with a TBR list longer than you came with. After all, the only thing better than getting lost in a good book is finding people who love them just as much as you do!"
  },
  {
    "id": 30,
    "slug": "debate-season-1-round-6-2026",
    "title": "Debate Season 1 | Round 6",
    "category": "Debating",
    "date": "2026-11-02",
    "startsAt": "2026-11-02T17:00:00+00:00",
    "endsAt": "2026-11-02T20:00:00+00:00",
    "time": "17:00–20:00",
    "registrationLink": "https://luma.com/nbzotuiw",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Round 6 of the society’s first debate season, themed “Art & Artist”. Scores are available in the competition record.",
    "tags": [
      "In Person"
    ],
    "competitionId": "debate-season-1-2026"
  },
  {
    "id": 31,
    "slug": "university-of-law-barrister-workshop-november-2026",
    "title": "University of Law | Barrister Workshop",
    "category": "Careers",
    "date": "2026-11-03",
    "startsAt": "2026-11-03T17:00:00+00:00",
    "endsAt": "2026-11-03T19:00:00+00:00",
    "time": "17:00–19:00",
    "registrationLink": "https://luma.com/c38f09m4",
    "location": "Curzon Building, room to be confirmed",
    "description": "A barrister workshop with the University of Law. Further session details to be announced.",
    "tags": [
      "In Person"
    ],
    "collaborators": [
      {
        "name": "University of Law"
      }
    ]
  },
  {
    "id": 32,
    "slug": "mooting-season-1-round-3-november-2026",
    "title": "Mooting Competition: Season 1, Round 3 — Tort Law",
    "category": "Mooting",
    "date": "2026-11-04",
    "startsAt": "2026-11-04T16:00:00+00:00",
    "endsAt": "2026-11-04T20:00:00+00:00",
    "time": "16:00–20:00",
    "registrationLink": "https://luma.com/alv8c8ey",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Round 3 of the society’s first mooting season, covering Tort Law. Further case details to be announced.",
    "tags": [
      "In Person"
    ],
    "competitionId": "mooting-season-1-2026"
  },
  {
    "id": 33,
    "slug": "lawsoc-her-space-debate-november-2026",
    "title": "LawSoc x Her Space Debate Collab",
    "category": "Debating",
    "date": "2026-11-10",
    "startsAt": "2026-11-10T17:00:00+00:00",
    "endsAt": "2026-11-10T20:00:00+00:00",
    "time": "17:00–20:00",
    "registrationLink": "https://luma.com/hg36183m",
    "location": "Curzon Building, room to be confirmed",
    "description": "A collaborative debate with BCU Law & Debating Society and Her Space. Further details to be announced.",
    "tags": [
      "In Person"
    ],
    "collaborators": [
      {
        "name": "Her Space"
      }
    ]
  },
  {
    "id": 34,
    "slug": "second-public-speaking-workshop-november-2026",
    "title": "Second Public Speaking Workshop",
    "category": "Skills",
    "date": "2026-11-12",
    "startsAt": "2026-11-12T17:00:00+00:00",
    "endsAt": "2026-11-12T19:00:00+00:00",
    "time": "17:00–19:00",
    "registrationLink": "https://luma.com/63wlzkfp",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Develop your public speaking skills with Maryam Ahmed, from sharpening your delivery to turning a speech into a compelling argument.",
    "tags": [
      "In Person"
    ],
    "speakers": [
      "Maryam Ahmed"
    ],
    "fullDescription": "Public Speaking for Beginners led by Maryam Ahmed | Head of Development at BCU Law & Debating Society.\nThis workshop will explore the skills to turn your speech into a compelling argument worth listening to.\nWhether you want to develop or practice your skills, sharpen your delivery or learn to command a room, this is the workshop for you."
  },
  {
    "id": 35,
    "slug": "debate-season-1-round-7-2026",
    "title": "Debate Season 1 | Round 7",
    "category": "Debating",
    "date": "2026-11-16",
    "startsAt": "2026-11-16T17:00:00+00:00",
    "endsAt": "2026-11-16T20:00:00+00:00",
    "time": "17:00–20:00",
    "registrationLink": "https://luma.com/z1d8huma",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Round 7 of the society’s first debate season: a collaboration with BCU Computing Society on AI and developers. Scores are available in the competition record.",
    "collaborators": [
      {
        "name": "BCU Computing Society"
      }
    ],
    "tags": [
      "In Person"
    ],
    "competitionId": "debate-season-1-2026"
  },
  {
    "id": 36,
    "slug": "university-of-law-commercial-awareness-november-2026",
    "title": "University of Law | Commercial Awareness Workshop",
    "category": "Careers",
    "date": "2026-11-17",
    "startsAt": "2026-11-17T17:00:00+00:00",
    "endsAt": "2026-11-17T19:00:00+00:00",
    "time": "17:00–19:00",
    "registrationLink": "https://luma.com/gguggza3",
    "location": "Curzon Building, room to be confirmed",
    "description": "A commercial awareness workshop with the University of Law. Further session details to be announced.",
    "tags": [
      "In Person"
    ],
    "collaborators": [
      {
        "name": "University of Law"
      }
    ]
  },
  {
    "id": 37,
    "slug": "debate-season-1-round-8-2026",
    "title": "Debate Season 1 | Round 8",
    "category": "Debating",
    "date": "2026-11-23",
    "startsAt": "2026-11-23T17:00:00+00:00",
    "endsAt": "2026-11-23T20:00:00+00:00",
    "time": "17:00–20:00",
    "registrationLink": "https://luma.com/mynm3lj0",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Round 8 of the society’s first debate season. Congratulations to Kaya for winning Round 8, with a special appearance from our President, Armaanpreet Singh. Scores are available in the competition record.",
    "tags": [
      "In Person"
    ],
    "competitionId": "debate-season-1-2026"
  },
  {
    "id": 38,
    "slug": "book-club-second-meet-up-november-2026",
    "title": "Book Club | Second Meet Up",
    "category": "Social",
    "date": "2026-11-25",
    "startsAt": "2026-11-25T17:00:00+00:00",
    "endsAt": "2026-11-25T19:00:00+00:00",
    "time": "17:00–19:00",
    "registrationLink": "https://luma.com/hfpxumh2",
    "location": "Crown Court (C303), Curzon Building",
    "description": "Join Maryam Ahmed for the second book club meet-up. Bring a book, share recommendations and enjoy a lively discussion.",
    "tags": [
      "In Person"
    ],
    "speakers": [
      "Maryam Ahmed"
    ],
    "fullDescription": "Law & Debating Society presents Book Club led by Maryam Ahmed | Head of Development.\nONE ROOM | MANY BOOKS!\nWhether you’re bringing a beloved favourite, an underrated gem, or the book you just can’t stop thinking about, come along for a cosy book club session filled with stories, recommendations, and lively discussion! From fantasy to romance, thrillers to non-fiction, every book has a story worth sharing.\nBring a book, bring your opinions, and leave with a TBR list longer than you came with. After all, the only thing better than getting lost in a good book is finding people who love them just as much as you do!"
  },
  {
    "id": 39,
    "slug": "cv-workshop-careers-service-november-2026",
    "title": "CV Workshop | Collab with Careers Service",
    "category": "Careers",
    "date": "2026-11-26",
    "time": "13:00–14:00",
    "startsAt": "2026-11-26T13:00:00+00:00",
    "endsAt": "2026-11-26T14:00:00+00:00",
    "registrationLink": "https://luma.com/rj6v987q",
    "location": "Curzon Building, room to be confirmed",
    "description": "A CV workshop in collaboration with the Careers Service. Further session details to be announced.",
    "tags": [
      "In Person"
    ],
    "collaborators": [
      {
        "name": "Careers Service"
      }
    ]
  },
  {
    id: 40,
    slug: "ncc-2027-registration-deadline",
    title: "National Combined Competition 2027: Registration Deadline",
    category: "Mooting",
    date: "2026-12-11",
    endsAt: "2026-12-11T23:59:00+00:00",
    time: "Closes 23:59",
    location: "Online registration",
    organiser: "partner",
    partnerName: "National Combined Competition",
    competitionId: "ncc-2027",
    registrationLink: "https://forms.gle/MagSx5uaevWhMNEd6",
    description:
      "Registration for the National Combined Mock Trial & Moot Court Competition 2027 closes at 23:59 on 11 December 2026. A rare chance to engage directly in advocacy without the medium of a written submission round.",
    fullDescription:
      "The National Combined Mock Trial & Moot Court Competition (“NCC”) 2027 is a rare chance for students to engage directly in advocacy without the medium of a written submission round. Registration is free and closes at 23:59 on 11 December 2026.\n\nEligibility: open to part-time or full-time students who will be on any course at a higher education institution as of 31 May 2027. Participants may not have qualified to practise law in any jurisdiction, or have previously reached the Semi-Final round of the competition.\n\nTeams: each institution may put forward one team of two eligible participants, and the same two participants must take part in every round. Registration must be made by a member of the institution’s faculty, or on their behalf with their express consent. If you are interested in representing BCU, contact the society.\n\nFormat: five in-person rounds, each scored out of 160 per team. Mock trials (fact-finding, heard in the High Court, Magistrates’ Court or Crown Court) and moots (points of law, heard in the Court of Appeal or UK Supreme Court) each have 64 minutes of speaking time.\n\nTimetable: 1st Preliminary Round (mock trial) before 24 January 2027 · 2nd Preliminary Round (moot) before 24 February 2027, after which the top eight teams advance · Quarter-Final (mock trial and moot) before 24 March 2027 · Semi-Final before 24 April 2027 · Final on a date to be confirmed, no later than 31 May 2027.\n\nContact: the Competition Convenor, Jonathan Martin, at nationalcombinedcompetition@gmail.com.",
    tags: ["External Competition", "Mock Trial", "Moot", "Free Entry"],
    featured: true,
  },
  {
    id: 41,
    slug: "inner-temple-intervarsity-moot-january-2027",
    title: "Inner Temple Intervarsity Moot 2027",
    category: "Mooting",
    date: "2027-01-31",
    startsAt: "2027-01-31T09:00:00+00:00",
    time: "9:00 am into the evening",
    location: "Venue to be confirmed",
    organiser: "partner",
    partnerName: "Inner Temple",
    competitionId: "inner-temple-intervarsity-moot-2027",
    registrationPending: true,
    description:
      "Inner Temple’s 2027 Intervarsity Moot, with the champions awarded the King of Bhutan Cup. Applications close at 23:59 on 1 January 2027.",
    fullDescription:
      "Inner Temple’s 2027 Intervarsity Moot takes place on Sunday 31 January 2027, from 9 am into the evening. The champions of the moot will be awarded the King of Bhutan Cup.\n\nDeadline: 23:59 on 1 January 2027.\n\nEligibility: competitors should be from a university and should not yet have secured pupillage. Eligible courses include qualifying law degrees (LLB and GDL) and non-law degrees. BTC students are not eligible.\n\nThe registration link will be added once confirmed.",
    tags: ["External Competition", "Moot", "King of Bhutan Cup"],
    featured: true,
  },
];
