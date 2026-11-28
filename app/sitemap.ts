import type { MetadataRoute } from "next";
import { blackoutSets } from "@/content/blackout";
import { constraintSets } from "@/content/constraint";
import { fillInSets } from "@/content/fill-in";
import { SITE_URL } from "@/lib/seo";

// The same set lists the home page shows.
export default function sitemap(): MetadataRoute.Sitemap {
  const sets = [...constraintSets, ...fillInSets, ...blackoutSets];
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/privacy` },
    ...sets.map((set) => ({ url: `${SITE_URL}/sets/${set.id}` })),
  ];
}
