import Link from "next/link";
import { PageFrame } from "./components/page-frame";

// Shown for any unknown address, including unknown set ids.
export default function NotFound() {
  return (
    <PageFrame backHref="/">
      <h1 className="font-display text-4xl leading-tight font-extrabold">Missed rep.</h1>
      <p className="-mt-2 text-muted">This page doesn&apos;t exist. Maybe the link was cut short.</p>
      <Link href="/" className="grid min-h-12 place-items-center rounded-full bg-ink font-display text-lg font-black text-bg">
        Back to the sets
      </Link>
    </PageFrame>
  );
}
