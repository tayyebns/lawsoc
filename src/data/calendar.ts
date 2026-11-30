// ─────────────────────────────────────────────────────────────
// Events Calendar — dates from the PI Annual Events Calendar (updated 30 Nov 2026)
//
// These entries appear on /calendar only. Anything with a full event page
// (registration link, poster, description) belongs in events.ts instead —
// those show on the calendar automatically, so don't list them twice.
//
// status: "confirmed" once the date is fixed (or the event has happened),
//         "tbc" while it is awaiting confirmation.
// time:   display text, e.g. "4–7 pm". Leave out when not yet known.
// ─────────────────────────────────────────────────────────────

import type { EventCategory } from "./events";

export interface CalendarEntry {
  date: string; // ISO: "2027-02-02"
  title: string;
  category: EventCategory;
  status: "confirmed" | "tbc";
  time?: string;
  location?: string;
}

const BOOK_CLUB_ROOM = "Room varies; check the WhatsApp announcement";

export const calendarEntries: CalendarEntry[] = [
  // September 2026
  { date: "2026-09-07", title: "Social at O’Neill’s Birmingham", category: "Social", status: "confirmed", time: "2 pm", location: "O’Neill’s Birmingham" },
  { date: "2026-09-17", title: "Welcome Fair", category: "Networking", status: "tbc" },

  // October 2026
  { date: "2026-10-09", title: "Legal Journal Club", category: "Skills", status: "confirmed", time: "2–3:30 pm" },
  { date: "2026-10-19", title: "Sikhs in Law: Black History Month Workshop", category: "Inclusion", status: "tbc" },
  { date: "2026-10-23", title: "Legal Journal Club", category: "Skills", status: "confirmed", time: "2–3:30 pm" },
  { date: "2026-10-29", title: "Debate (online)", category: "Debating", status: "confirmed", time: "2–6 pm", location: "Online" },
  { date: "2026-10-29", title: "Public Speaking with Maryam", category: "Skills", status: "tbc" },

  // November 2026
  { date: "2026-11-11", title: "Medical Negligence Moot", category: "Mooting", status: "tbc" },
  { date: "2026-11-19", title: "A Day in the Life of a Lawyer with BPP", category: "Careers", status: "confirmed", time: "5–8 pm" },
  { date: "2026-11-30", title: "Disability Awareness Month Debate with Khadija", category: "Inclusion", status: "tbc" },

  // December 2026
  { date: "2026-12-01", title: "Debate", category: "Debating", status: "tbc", time: "5–8 pm" },
  { date: "2026-12-02", title: "Moot", category: "Mooting", status: "tbc", time: "4–7 pm" },
  { date: "2026-12-03", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2026-12-04", title: "Karaoke Night", category: "Social", status: "confirmed", time: "5 pm onwards" },
  { date: "2026-12-04", title: "End-of-Semester Movie Night (proposed)", category: "Social", status: "tbc" },
  { date: "2026-12-09", title: "Criminal Trial", category: "Mooting", status: "tbc" },
  { date: "2026-12-25", title: "Secret Santa", category: "Social", status: "tbc" },
  { date: "2026-12-30", title: "Maryam’s Book Club", category: "Social", status: "confirmed", location: BOOK_CLUB_ROOM },

  // January 2027
  { date: "2027-01-09", title: "Mock Jury Trial at Crown Court", category: "Mooting", status: "tbc" },
  { date: "2027-01-25", title: "Case of the Week, plus Commercial Awareness or Client Interview", category: "Skills", status: "tbc", time: "1–2:30 pm and 4–7 pm" },
  { date: "2027-01-26", title: "Speed Debate Social Night", category: "Debating", status: "tbc" },
  { date: "2027-01-27", title: "Maryam’s Book Club", category: "Social", status: "confirmed", location: BOOK_CLUB_ROOM },
  { date: "2027-01-27", title: "Moot", category: "Mooting", status: "tbc" },
  { date: "2027-01-29", title: "Legal Journal Club", category: "Skills", status: "tbc", time: "2–3:30 pm" },

  // February 2027
  { date: "2027-02-01", title: "Case of the Week and Commercial Awareness", category: "Skills", status: "tbc", time: "1–2:30 pm" },
  { date: "2027-02-02", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-04", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-08", title: "Case of the Week, Negotiation and Client Interview", category: "Skills", status: "tbc", time: "1–2:30 pm and 4–7 pm" },
  { date: "2027-02-09", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-10", title: "Moot", category: "Mooting", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-11", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-12", title: "Legal Journal Club", category: "Skills", status: "tbc", time: "2–3:30 pm" },
  { date: "2027-02-15", title: "Case of the Week and Commercial Awareness", category: "Skills", status: "tbc", time: "1–2:30 pm" },
  { date: "2027-02-16", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-18", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-22", title: "Case of the Week, Negotiation and Client Interview", category: "Skills", status: "tbc", time: "1–2:30 pm and 4–7 pm" },
  { date: "2027-02-23", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-24", title: "Maryam’s Book Club", category: "Social", status: "confirmed", location: BOOK_CLUB_ROOM },
  { date: "2027-02-24", title: "Moot", category: "Mooting", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-25", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-02-26", title: "Legal Journal Club", category: "Skills", status: "tbc", time: "2–3:30 pm" },

  // March 2027
  { date: "2027-03-01", title: "Case of the Week and Commercial Awareness", category: "Skills", status: "tbc", time: "1–2:30 pm" },
  { date: "2027-03-02", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-04", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-05", title: "Iftar: Culture and History", category: "Inclusion", status: "tbc" },
  { date: "2027-03-08", title: "Women in Law, Case of the Week and Negotiation or Client Interview", category: "Skills", status: "tbc", time: "1–2:30 pm and 4–7 pm" },
  { date: "2027-03-09", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-10", title: "Moot", category: "Mooting", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-11", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-12", title: "Legal Journal Club", category: "Skills", status: "tbc", time: "2–3:30 pm" },
  { date: "2027-03-15", title: "Case of the Week and Commercial Awareness", category: "Skills", status: "tbc", time: "1–2:30 pm" },
  { date: "2027-03-16", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-18", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-19", title: "Next Steps Panel Discussion with Industry Professionals", category: "Careers", status: "tbc" },
  { date: "2027-03-22", title: "Case of the Week, Negotiation and Client Interview", category: "Skills", status: "tbc", time: "1–2:30 pm and 4–7 pm" },
  { date: "2027-03-23", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-24", title: "Maryam’s Book Club", category: "Social", status: "confirmed", location: BOOK_CLUB_ROOM },
  { date: "2027-03-24", title: "Moot", category: "Mooting", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-25", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-03-26", title: "Legal Journal Club", category: "Skills", status: "tbc", time: "2–3:30 pm" },

  // April 2027
  { date: "2027-04-13", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-04-14", title: "Moot", category: "Mooting", status: "tbc", time: "4–7 pm" },
  { date: "2027-04-15", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-04-16", title: "Legal Journal Club", category: "Skills", status: "tbc", time: "2–3:30 pm" },
  { date: "2027-04-19", title: "Case of the Week and Commercial Awareness", category: "Skills", status: "tbc", time: "1–2:30 pm" },
  { date: "2027-04-20", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-04-22", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-04-26", title: "Case of the Week, Negotiation and Client Interview", category: "Skills", status: "tbc", time: "1–2:30 pm and 4–7 pm" },
  { date: "2027-04-27", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-04-28", title: "Maryam’s Book Club", category: "Social", status: "confirmed", location: BOOK_CLUB_ROOM },
  { date: "2027-04-28", title: "Moot", category: "Mooting", status: "tbc", time: "4–7 pm" },
  { date: "2027-04-29", title: "Debate", category: "Debating", status: "tbc", time: "4–7 pm" },
  { date: "2027-04-30", title: "Legal Journal Club", category: "Skills", status: "tbc", time: "2–3:30 pm" },

  // May 2027
  { date: "2027-05-24", title: "Law Ball (provisional)", category: "Social", status: "tbc" },
  { date: "2027-05-26", title: "Maryam’s Book Club", category: "Social", status: "confirmed", location: BOOK_CLUB_ROOM },
];
