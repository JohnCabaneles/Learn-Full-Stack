"use client";

import { useLearningState } from "@/components/learning-state";

/** A personal-notes textarea per lesson, persisted to localStorage. */
export function LessonNotes({
  trackSlug,
  lessonSlug,
}: {
  trackSlug: string;
  lessonSlug: string;
}) {
  const { hydrated, getNote, setNote } = useLearningState();
  // Read straight from the store on every render — that's the
  // useSyncExternalStore pattern. No local draft state, no syncing effect.
  const note = hydrated ? getNote(trackSlug, lessonSlug) : "";
  const hasContent = note.trim().length > 0;

  return (
    <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="flex items-center gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          📝 Your notes
        </p>
        {hasContent && (
          <span className="text-[11px] text-emerald-400">saved · local only</span>
        )}
      </div>
      <p className="mt-1 text-xs text-slate-500">
        Your one-line takeaway from this lesson — or a code snippet to remember.
        Saved in your browser, never sent anywhere.
      </p>
      <textarea
        value={note}
        onChange={(e) => setNote(trackSlug, lessonSlug, e.target.value)}
        placeholder="Write a note…"
        disabled={!hydrated}
        className="mt-3 block min-h-[5rem] w-full resize-y rounded-lg border border-white/10 bg-slate-950/40 px-3 py-2 font-mono text-[13px] leading-relaxed text-slate-200 outline-none placeholder:text-slate-600 focus:border-cyan-500/40 disabled:opacity-60"
      />
    </section>
  );
}
