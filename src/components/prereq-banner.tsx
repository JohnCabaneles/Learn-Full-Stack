"use client";

import Link from "next/link";
import { useProgress } from "@/components/progress";
import { getTrack, lessonCount } from "@/lib/curriculum";

/** A soft nudge shown on a track page if any prereq isn't 100% done. */
export function PrereqBanner({
  prereqSlugs,
  currentTrackTitle,
}: {
  prereqSlugs: string[];
  currentTrackTitle: string;
}) {
  const { hydrated, completedInTrack } = useProgress();

  if (!hydrated || prereqSlugs.length === 0) return null;

  const incomplete = prereqSlugs
    .map((slug) => {
      const t = getTrack(slug);
      if (!t) return null;
      const total = lessonCount(t);
      const done = completedInTrack(slug);
      return done < total ? { slug, title: t.title, done, total, emoji: t.emoji } : null;
    })
    .filter((x): x is { slug: string; title: string; done: number; total: number; emoji: string } => !!x);

  if (incomplete.length === 0) return null;

  return (
    <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-sm">
      <p className="font-medium text-amber-200">
        Heads up — {currentTrackTitle} builds on what comes earlier.
      </p>
      <p className="mt-1 text-amber-100/80">
        You haven&apos;t finished{" "}
        {incomplete.map((p, i) => (
          <span key={p.slug}>
            {i > 0 && (i === incomplete.length - 1 ? " and " : ", ")}
            <Link
              href={`/tracks/${p.slug}`}
              className="font-medium underline underline-offset-2 hover:no-underline"
            >
              {p.emoji} {p.title}
            </Link>
            <span className="text-amber-100/60"> ({p.done}/{p.total})</span>
          </span>
        ))}
        . You can still dive in here — but those tracks fill in the gaps if anything below
        feels like it&apos;s skipping a step.
      </p>
    </div>
  );
}
