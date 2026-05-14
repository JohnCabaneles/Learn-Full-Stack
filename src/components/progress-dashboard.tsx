"use client";

import Link from "next/link";
import { useState } from "react";
import { tracks, lessonCount, fullStackPath, getTrack } from "@/lib/curriculum";
import { useProgress } from "@/components/progress";
import { ResumeCard } from "@/components/progress-ui";

function firstUnfinishedLesson(trackSlug: string, isDone: (t: string, l: string) => boolean) {
  const track = getTrack(trackSlug);
  if (!track) return undefined;
  for (const mod of track.modules) {
    for (const lesson of mod.lessons) {
      if (!isDone(track.slug, lesson.slug)) return lesson;
    }
  }
  return undefined; // all done
}

export function ProgressDashboard() {
  const { completed, completedInTrack, isDone, reset, hydrated } = useProgress();
  const [confirming, setConfirming] = useState(false);

  const totalLessons = tracks.reduce((n, t) => n + lessonCount(t), 0);
  const doneTotal = hydrated ? completed.size : 0;
  const pct = totalLessons ? Math.round((doneTotal / totalLessons) * 100) : 0;
  const tracksStarted = hydrated
    ? tracks.filter((t) => completedInTrack(t.slug) > 0).length
    : 0;
  const tracksFinished = hydrated
    ? tracks.filter((t) => completedInTrack(t.slug) === lessonCount(t)).length
    : 0;

  if (!hydrated) {
    return (
      <p className="mt-10 text-slate-500">Loading your progress…</p>
    );
  }

  const fresh = doneTotal === 0;

  return (
    <div className="mt-8">
      {fresh ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-lg font-semibold text-slate-100">Nothing here yet</h2>
          <p className="mt-1.5 max-w-xl text-slate-400">
            Complete a lesson and it shows up here. Your progress lives in this browser only —
            no account, nothing leaves your machine.
          </p>
          <Link
            href="/tracks/html-css/how-the-web-works"
            className="mt-4 inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
          >
            Start at lesson one →
          </Link>
        </div>
      ) : (
        <>
          <ResumeCard className="mb-6" />

          {/* Headline stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { v: `${doneTotal}/${totalLessons}`, l: "lessons done" },
              { v: `${pct}%`, l: "overall" },
              { v: `${tracksStarted}/${tracks.length}`, l: "tracks started" },
              { v: String(tracksFinished), l: "tracks finished" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-2xl font-bold text-white">{s.v}</div>
                <div className="mt-0.5 text-xs text-slate-400">{s.l}</div>
              </div>
            ))}
          </div>

          {/* Overall bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-500 transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </>
      )}

      {/* Per-track breakdown, in roadmap order */}
      <h2 className="mt-12 text-xs font-semibold uppercase tracking-wider text-slate-500">
        By track
      </h2>
      <ul className="mt-4 space-y-3">
        {fullStackPath.map((step) => {
          const track = getTrack(step.trackSlug)!;
          const total = lessonCount(track);
          const done = completedInTrack(track.slug);
          const trackPct = total ? Math.round((done / total) * 100) : 0;
          const nextLesson = firstUnfinishedLesson(track.slug, isDone);
          const finished = done === total;
          return (
            <li
              key={track.slug}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br ${track.gradient} text-lg`}
                >
                  {track.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <Link
                      href={`/tracks/${track.slug}`}
                      className="font-semibold text-slate-100 hover:text-white"
                    >
                      {track.title}
                    </Link>
                    <span className="text-xs text-slate-500">
                      {finished ? `all ${total} done ✓` : `${done} / ${total} lessons`}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        finished
                          ? "bg-emerald-500"
                          : "bg-linear-to-r from-cyan-400 to-violet-500"
                      }`}
                      style={{ width: `${trackPct}%` }}
                    />
                  </div>
                </div>
                <div className="shrink-0">
                  {finished ? (
                    <Link
                      href={`/tracks/${track.slug}`}
                      className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-200"
                    >
                      Review
                    </Link>
                  ) : nextLesson ? (
                    <Link
                      href={`/tracks/${track.slug}/${nextLesson.slug}`}
                      className="rounded-lg bg-white/10 px-3 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-white/15"
                    >
                      {done === 0 ? "Start →" : "Continue →"}
                    </Link>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Reset */}
      {!fresh && (
        <div className="mt-12 rounded-2xl border border-rose-500/20 bg-rose-500/[0.04] p-5">
          <h2 className="font-semibold text-slate-100">Reset progress</h2>
          <p className="mt-1 text-sm text-slate-400">
            Clears every completed lesson and your &quot;continue&quot; bookmark from this browser.
            This can&apos;t be undone.
          </p>
          {confirming ? (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  reset();
                  setConfirming(false);
                }}
                className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
              >
                Yes, erase everything
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="mt-3 rounded-lg border border-rose-500/40 px-4 py-2 text-sm font-medium text-rose-300 transition hover:bg-rose-500/10"
            >
              Reset all progress
            </button>
          )}
        </div>
      )}
    </div>
  );
}
