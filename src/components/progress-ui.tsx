"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useProgress } from "@/components/progress";
import { getLesson } from "@/lib/curriculum";

/** Records this lesson as the "last opened" one. Renders nothing. */
export function LessonVisitTracker({
  trackSlug,
  lessonSlug,
}: {
  trackSlug: string;
  lessonSlug: string;
}) {
  const { recordVisit } = useProgress();
  useEffect(() => {
    recordVisit(trackSlug, lessonSlug);
  }, [recordVisit, trackSlug, lessonSlug]);
  return null;
}

/** "Continue where you left off" card. Hidden until there's a last lesson. */
export function ResumeCard({ className = "" }: { className?: string }) {
  const { lastLesson, isDone, hydrated } = useProgress();
  if (!hydrated || !lastLesson) return null;
  const found = getLesson(lastLesson.trackSlug, lastLesson.lessonSlug);
  if (!found) return null;
  const { track, lesson, next } = found;
  const done = isDone(track.slug, lesson.slug);
  // If the last lesson is finished and there's a next one, point at the next.
  const target = done && next ? next : lesson;
  const label = done && next ? "Continue with" : done ? "Revisit" : "Pick up where you left off";

  return (
    <Link
      href={`/tracks/${track.slug}/${target.slug}`}
      className={`flex items-center gap-4 rounded-2xl border border-cyan-500/25 bg-linear-to-br from-cyan-500/10 to-violet-500/10 p-5 transition hover:border-cyan-400/40 ${className}`}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-linear-to-br ${track.gradient} text-xl shadow-lg`}
      >
        {track.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium uppercase tracking-wider text-cyan-300">
          {label}
        </span>
        <span className="block truncate font-semibold text-slate-100">{target.title}</span>
        <span className="block truncate text-sm text-slate-500">{track.title}</span>
      </span>
      <span className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-slate-950">
        Resume →
      </span>
    </Link>
  );
}

/** Slim progress bar + count for a single track. */
export function TrackProgress({
  trackSlug,
  total,
  showLabel = true,
}: {
  trackSlug: string;
  total: number;
  showLabel?: boolean;
}) {
  const { completedInTrack, hydrated } = useProgress();
  const done = hydrated ? completedInTrack(trackSlug) : 0;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="w-full">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1.5 text-xs text-slate-500">
          {done === 0
            ? `${total} lessons`
            : done === total
              ? `All ${total} lessons done ✓`
              : `${done} / ${total} lessons`}
        </p>
      )}
    </div>
  );
}

/** Checkbox-style toggle for a lesson row in a list. */
export function LessonCheck({
  trackSlug,
  lessonSlug,
}: {
  trackSlug: string;
  lessonSlug: string;
}) {
  const { isDone, toggle, hydrated } = useProgress();
  const done = hydrated && isDone(trackSlug, lessonSlug);
  return (
    <button
      type="button"
      aria-label={done ? "Mark lesson incomplete" : "Mark lesson complete"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(trackSlug, lessonSlug);
      }}
      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs transition ${
        done
          ? "border-emerald-500 bg-emerald-500 text-slate-950"
          : "border-white/20 text-transparent hover:border-cyan-400 hover:text-cyan-400/40"
      }`}
    >
      ✓
    </button>
  );
}

/** Big toggle button shown at the bottom of a lesson page. */
export function CompleteLessonButton({
  trackSlug,
  lessonSlug,
}: {
  trackSlug: string;
  lessonSlug: string;
}) {
  const { isDone, toggle, hydrated } = useProgress();
  const done = hydrated && isDone(trackSlug, lessonSlug);
  return (
    <button
      type="button"
      onClick={() => toggle(trackSlug, lessonSlug)}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
        done
          ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/20"
          : "bg-white text-slate-950 hover:bg-cyan-100"
      }`}
    >
      {done ? "✓ Completed — click to undo" : "Mark this lesson complete"}
    </button>
  );
}
