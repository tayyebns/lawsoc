// ─────────────────────────────────────────────────────────────
// Publications Data
// Add new publications, newsletters, magazines, articles,
// and workshop materials here.
// ─────────────────────────────────────────────────────────────

export type PublicationCategory = "Newsletter" | "Magazine" | "Article" | "Workshop Material" | "Student Publication";

export interface Publication {
  id: number;
  slug: string;          // URL for the online reader: /publications/<slug>
  title: string;
  category: PublicationCategory;
  date: string;          // ISO: "2026-07-10"
  description: string;
  link: string;          // External link to PDF, Google Drive, etc.
  author?: string;
  image?: string;        // Optional cover image path
  imageAlt?: string;
  fileSize?: string;     // Shown next to the download link, e.g. "PDF, 7.9 MB"
  contents?: { section: string; title: string; author?: string }[];
  pages?: string[];      // Page images, in order, for the flip-book reader
  pageWidth?: number;    // Page image size in pixels (all pages share it)
  pageHeight?: number;
}

export const publications: Publication[] = [
  {
    id: 1,
    slug: "vibes-and-statutes-edition-one",
    title: "Vibes and Statutes: Edition One",
    category: "Student Publication",
    date: "2026-11-29",
    description:
      "The first edition of the BCU Law & Debating Society’s student-led journal: exploring the law, the arguments and the perspectives. Legal commentary, debate and student perspectives, with occasional glimpses of life within the society.",
    link: "/documents/vibes-and-statutes-edition-one-november-2026.pdf",
    author: "Malaikah Ramzan and Maryam Hussain · designed by Maryam Ahmad",
    image: "/images/publications/vibes-and-statutes-edition-one/page-1.jpg",
    imageAlt:
      "Cover of Vibes and Statutes, Edition One, November 2026, with the BCU Law Society crest.",
    fileSize: "PDF, 7.9 MB",
    pages: Array.from(
      { length: 9 },
      (_, i) => `/images/publications/vibes-and-statutes-edition-one/page-${i + 1}.jpg`,
    ),
    pageWidth: 1400,
    pageHeight: 1750,
    contents: [
      {
        section: "Legal Spotlight",
        title: "Who Gets to Be Heard and Who Decides? Protest, proscription and the limits of state power",
        author: "Malaikah Ramzan",
      },
      {
        section: "Ideas & Innovation",
        title: "Should Solar Radiation Modification Be Allowed? Climate intervention, scientific uncertainty and ethical questions",
        author: "Maryam Hussain",
      },
      {
        section: "The Robing Room",
        title: "Funny Thing, Your Honour: 77 retakes and one very patient committee",
      },
      {
        section: "Closing Notes",
        title: "Contributors and the Society: a note to readers and editorial credits",
      },
    ],
  },
];
