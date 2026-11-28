import type { Metadata } from "next";
import Link from "next/link";
import { blackoutSets } from "@/content/blackout";
import { constraintSets } from "@/content/constraint";
import { fillInSets } from "@/content/fill-in";
import { howToPlay, type Mechanic } from "@/content/how-to-play";
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata, SITE_URL } from "@/lib/seo";
import { BestBadge } from "./components/best-badge";
import { HowToPlaySheet } from "./components/how-to-play-sheet";
import { PageFrame } from "./components/page-frame";
import { SiteFooter } from "./components/site-footer";

const sections: { mechanic: Mechanic; sets: { id: string; title: string; blurb: string }[] }[] = [
  { mechanic: "constraint", sets: constraintSets },
  { mechanic: "fill-in", sets: fillInSets },
  { mechanic: "blackout", sets: blackoutSets },
];

export const metadata: Metadata = pageMetadata("/", HOME_TITLE, HOME_DESCRIPTION);

// Structured data for search engines and AI answers.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Wriceps", url: `${SITE_URL}/` },
    {
      "@type": "WebApplication",
      name: "Wriceps",
      url: `${SITE_URL}/`,
      description: HOME_DESCRIPTION,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: {
        "@type": "Person",
        name: "Sid Sharma",
        sameAs: ["https://github.com/writersid", "https://x.com/anignorantatom"],
      },
    },
  ],
};

export default function Home() {
  return (
    <PageFrame>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <h1 className="font-display text-4xl leading-tight font-extrabold">Build your writing muscles.</h1>
      <p className="-mt-2 text-muted">Short writing workouts.</p>
      {sections.map(({ mechanic, sets }) => (
        <section key={mechanic} aria-labelledby={`section-${mechanic}`} className="mt-2 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <h2 id={`section-${mechanic}`} className="text-xs font-semibold tracking-widest text-violet uppercase">
              {howToPlay[mechanic].name}
            </h2>
            <HowToPlaySheet mechanic={mechanic} />
          </div>
          <p className="-mt-2 text-sm text-muted">{howToPlay[mechanic].intro}</p>
          <ul className="flex flex-col gap-2">
            {sets.map((set) => (
              <li key={set.id}>
                <Link href={`/sets/${set.id}`} className="flex flex-col gap-1 rounded-2xl border border-border bg-surface p-4">
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-display text-xl font-extrabold">{set.title}</span>
                    <BestBadge setId={set.id} />
                  </span>
                  <span className="text-sm text-muted">{set.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-sm text-muted">Your progress is saved in this browser only. Clearing your browser data erases it.</p>
      <SiteFooter />
    </PageFrame>
  );
}
