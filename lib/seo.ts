import type { Metadata } from "next";
import { alt, contentType, size } from "@/app/opengraph-image";

export const SITE_URL = "https://www.wriceps.com";

// The home page's title and description, also the defaults for every page.
export const HOME_TITLE = "Wriceps | Short Writing Exercises for Daily Practice";
export const HOME_DESCRIPTION =
  "Free writing exercises in short sets: write under word rules, fill in the blanks, or make a blackout poem. Each set is scored, with tips as you write.";

// A page's own openGraph replaces the one built from app/opengraph-image.tsx,
// so the preview card is named again here.
const image = { url: "/opengraph-image", type: contentType, alt, ...size };

// Title, description, canonical address, and link preview for one page.
// Paths are relative; metadataBase in app/layout.tsx makes them absolute.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
