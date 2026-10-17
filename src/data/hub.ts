import data from "./hub.json";
export interface Announcement {
  id: string;
  title: string;
  date: string;
  description: string;
  category?: string;
  image?: { src: string; alt: string };
  href?: string;
  reference?: {
    type: "event" | "resource" | "round";
    id: string;
    discipline?: "debating" | "mooting";
  };
}
export interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  href?: string;
  format?: "PDF" | "Document" | "Presentation" | "External link";
}
export interface Photo {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  date?: string;
}
export interface Album {
  id: string;
  title: string;
  eventSlug?: string;
  date?: string;
  photos: Photo[];
}
export interface Podcast {
  description: string;
  poster?: { src: string; alt: string };
  spotifyUrl?: string;
  episodes: {
    id: string;
    title: string;
    description: string;
    date?: string;
    spotifyUrl?: string;
    applePodcastsUrl?: string;
  }[];
}
export const hub = data as {
  announcements: Announcement[];
  resources: Resource[];
  podcast: Podcast;
  albums: Album[];
};
