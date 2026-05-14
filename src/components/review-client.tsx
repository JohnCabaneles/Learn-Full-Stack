"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLearningState } from "@/components/learning-state";
import { getQuizById } from "@/lib/curriculum";

export function ReviewClient() {
  const { hydrated, dueItems, reviewSummary, recordAnswer } = useLearningState();
  const [picked, setPicked] = useState<number | null>(null);

  // Snapshot due items once per render; advancing through the queue uses index.
  // (Each correct/wrong answer rescheduleds, but we don't want the queue to
  // jump around mid-session — so we capture the order at session start.)
  const [queue, setQueue] = useState<string[] | null>(null);
  const due = useMemo(() => dueItems(), [dueItems]);
  const summary = useMemo(() => reviewSummary(), [reviewSummary]);

  if (!hydrated) {
    return <p className="mt-10 text-sm text-slate-500">Loading your queue…</p>;
  }

  // Start a session: capture the queue.
  if (queue === null) {
    if (due.length === 0) {
      return <EmptyState summary={summary} />;
    }
    return (
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <p className="text-lg text-slate-100">
          {summary.dueNow} item{summary.dueNow === 1 ? "" : "s"} due now
          {summary.upcoming > 0 && ` · ${summary.upcoming} upcoming`}
        </p>
        <p className="mt-1 text-sm text-slate-500">
          A short, focused session beats a long one. Aim for 5–10 minutes a day.
        </p>
        <button
          type="button"
          onClick={() => {
            setQueue(due.map((d) => d.id));
            setPicked(null);
          }}
          className="mt-5 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
        >
          Start review →
        </button>
      </div>
    );
  }

  // Working through the queue.
  const total = queue.length;
  const remaining = queue.length;
  if (remaining === 0) {
    return <DoneState onAgain={() => setQueue(null)} originalTotal={total} />;
  }

  const id = queue[0];
  const item = getQuizById(id);
  if (!item) {
    // Stale id (lesson removed/renamed). Skip silently.
    return (
      <div className="mt-10">
        <p className="text-sm text-slate-500">Skipping a stale item…</p>
        <button
          type="button"
          className="hidden"
          ref={(el) => {
            if (el) queueMicrotask(() => setQueue((q) => q && q.slice(1)));
          }}
        />
      </div>
    );
  }

  const { quiz, trackSlug, lessonSlug, lessonTitle, trackTitle } = item;
  const revealed = picked !== null;
  const correct = picked === quiz.answer;

  function answer(i: number) {
    if (revealed) return;
    setPicked(i);
    recordAnswer(id, i === quiz.answer);
  }

  function next() {
    setPicked(null);
    setQueue((q) => (q ? q.slice(1) : q));
  }

  return (
    <div className="mt-10">
      <div className="mb-4 flex items-center gap-3 text-xs text-slate-500">
        <span className="rounded-full bg-white/5 px-2 py-0.5">
          {trackTitle} · {lessonTitle}
        </span>
        <span className="tabular-nums">
          {due.length - remaining + 1} / {due.length}
        </span>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <p className="font-medium text-slate-100">{quiz.question}</p>
        <div className="mt-4 grid gap-2">
          {quiz.options.map((opt, i) => {
            const isAnswer = i === quiz.answer;
            const isPicked = i === picked;
            let cls =
              "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]";
            if (revealed && isAnswer)
              cls = "border-emerald-500/60 bg-emerald-500/10 text-emerald-200";
            else if (revealed && isPicked && !isAnswer)
              cls = "border-rose-500/60 bg-rose-500/10 text-rose-200";
            else if (revealed) cls = "border-white/5 bg-white/[0.01] text-slate-500";
            return (
              <button
                key={i}
                type="button"
                onClick={() => answer(i)}
                disabled={revealed}
                className={`flex items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition disabled:cursor-default ${cls}`}
              >
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-current text-[10px] font-bold opacity-70">
                  {String.fromCharCode(65 + i)}
                </span>
                <span>{opt}</span>
                {revealed && isAnswer && <span className="ml-auto">✓</span>}
                {revealed && isPicked && !isAnswer && <span className="ml-auto">✗</span>}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div
            className={`mt-5 rounded-lg border px-4 py-3 text-sm ${
              correct
                ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-100"
                : "border-amber-500/30 bg-amber-500/5 text-amber-100"
            }`}
          >
            <strong>{correct ? "Right. " : "Missed. "}</strong>
            {quiz.explanation}
          </div>
        )}

        {revealed && (
          <div className="mt-5 flex items-center justify-between gap-3">
            <Link
              href={`/tracks/${trackSlug}/${lessonSlug}`}
              className="text-xs text-slate-500 underline underline-offset-2 hover:text-slate-300"
            >
              Open lesson ↗
            </Link>
            <button
              type="button"
              onClick={next}
              className="rounded-lg bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({
  summary,
}: {
  summary: { total: number; dueNow: number; upcoming: number };
}) {
  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
      <p className="text-2xl">🎯</p>
      <p className="mt-2 text-lg text-slate-100">Nothing due right now.</p>
      <p className="mt-1 text-sm text-slate-500">
        {summary.upcoming > 0
          ? `${summary.upcoming} item${summary.upcoming === 1 ? "" : "s"} scheduled for later. Come back tomorrow.`
          : "Answer a quiz in any lesson and it'll be scheduled here."}
      </p>
      <Link
        href="/tracks"
        className="mt-5 inline-block rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/5"
      >
        Browse tracks
      </Link>
    </div>
  );
}

function DoneState({
  originalTotal,
  onAgain,
}: {
  originalTotal: number;
  onAgain: () => void;
}) {
  return (
    <div className="mt-10 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
      <p className="text-2xl">✅</p>
      <p className="mt-2 text-lg text-emerald-100">
        Reviewed {originalTotal} item{originalTotal === 1 ? "" : "s"}.
      </p>
      <p className="mt-1 text-sm text-emerald-200/70">
        See you tomorrow. The items you missed will come back faster than the ones you nailed.
      </p>
      <button
        type="button"
        onClick={onAgain}
        className="mt-5 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/5"
      >
        Back to start
      </button>
    </div>
  );
}
