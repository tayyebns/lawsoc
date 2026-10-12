// ─────────────────────────────────────────────────────────────
// Publications Data
// Add new publications, newsletters, magazines, articles,
// and workshop materials here.
// ─────────────────────────────────────────────────────────────

export type PublicationCategory = "Newsletter" | "Magazine" | "Article" | "Workshop Material" | "Student Publication";

export interface Publication {
  id: number;
  title: string;
  category: PublicationCategory;
  date: string;          // ISO: "2026-07-10"
  description: string;
  link: string;          // External link to PDF, Google Drive, etc.
  author?: string;
  image?: string;        // Optional cover image path
}

export const publications: Publication[] = [
  // Publications will appear here once added.
];
