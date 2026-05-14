"use client";

import { useSyncExternalStore } from "react";

/* ============================================================ */
/* learning-state                                                 */
/* Two extra slices of local-only state, mirrored from           */
/* localStorage with useSyncExternalStore — same pattern as       */
/* progress.tsx, kept separate so progress.tsx stays focused.     */
/*                                                                */
/*  reviews — SM-2-ish scheduling for quiz items                  */
/*  notes   — free-text notes per lesson                          */
/* ============================================================ */

const REVIEW_KEY = "lf:reviews";
const NOTES_KEY = "lf:notes";

/** A single scheduled review item. */
export type ReviewEntry = {
  /** ms since epoch when this is next due */
  nextDueAt: number;
  /** ms since epoch when last answered (or 0 if never) */
  lastAnsweredAt: number;
  /** SM-2 ease factor (clamped to a sane range) */
  ease: number;
  /** Interval in days that produced nextDueAt */
  intervalDays: number;
  /** How many times in a row we've gotten it right */
  correctStreak: number;
  /** Total wrong answers (for surfacing weak spots) */
  lapses: number;
};

type State = {
  reviews: Record<string, ReviewEntry>;
  notes: Record<string, string>;
};

const serverSnapshot: State = { reviews: {}, notes: {} };

const listeners = new Set<() => void>();
let snapshot: State = serverSnapshot;
let loaded = false;

function loadOnce() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  let reviews: Record<string, ReviewEntry> = {};
  let notes: Record<string, string> = {};
  try {
    const raw = localStorage.getItem(REVIEW_KEY);
    if (raw) reviews = JSON.parse(raw) as Record<string, ReviewEntry>;
  } catch {
    /* ignore */
  }
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    if (raw) notes = JSON.parse(raw) as Record<string, string>;
  } catch {
    /* ignore */
  }
  snapshot = { reviews, notes };
}

function emit() {
  for (const l of listeners) l();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const onStorage = (e: StorageEvent) => {
    if (e.key === REVIEW_KEY || e.key === NOTES_KEY) {
      loaded = false;
      loadOnce();
      emit();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(onChange);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getSnapshot(): State {
  loadOnce();
  return snapshot;
}
function getServerSnapshot(): State {
  return serverSnapshot;
}

function setReviews(next: Record<string, ReviewEntry>) {
  snapshot = { ...snapshot, reviews: next };
  try {
    localStorage.setItem(REVIEW_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  emit();
}

function setNotes(next: Record<string, string>) {
  snapshot = { ...snapshot, notes: next };
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  emit();
}

/* ---- SM-2-ish scheduling ----------------------------------- */

const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_EASE = 1.3;

/** Compute next state from a (correct: boolean) answer. */
function schedule(prev: ReviewEntry | undefined, correct: boolean, now: number): ReviewEntry {
  const ease = prev?.ease ?? 2.5;
  const streak = prev?.correctStreak ?? 0;
  const lapses = prev?.lapses ?? 0;

  if (!correct) {
    // Lapse — start over, reduce ease.
    const nextEase = Math.max(MIN_EASE, ease - 0.2);
    return {
      ease: nextEase,
      intervalDays: 0, // due immediately on next pass; we space it 10 min on the page
      nextDueAt: now + 10 * 60 * 1000, // 10 minutes for relearn
      lastAnsweredAt: now,
      correctStreak: 0,
      lapses: lapses + 1,
    };
  }

  // Correct — schedule further out.
  let intervalDays: number;
  if (streak === 0) intervalDays = 1;
  else if (streak === 1) intervalDays = 3;
  else intervalDays = Math.max(1, Math.round((prev?.intervalDays ?? 1) * ease));

  return {
    ease,
    intervalDays,
    nextDueAt: now + intervalDays * DAY_MS,
    lastAnsweredAt: now,
    correctStreak: streak + 1,
    lapses,
  };
}

/* ---- Public hook ------------------------------------------- */

export type ReviewSummary = {
  total: number;
  /** items already seen and due now-or-earlier */
  dueNow: number;
  /** items seen, NOT due yet */
  upcoming: number;
};

export function useLearningState() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = state !== serverSnapshot;
  const { reviews, notes } = state;

  return {
    hydrated,

    /* ---- reviews ---- */
    reviews,
    /** Record a quiz answer and reschedule. */
    recordAnswer(id: string, correct: boolean) {
      const next = { ...reviews, [id]: schedule(reviews[id], correct, Date.now()) };
      setReviews(next);
    },
    /** Has this item been seen at least once? */
    hasSeen(id: string): boolean {
      return !!reviews[id];
    },
    /** Items currently due (in storage and due time has passed). */
    dueItems(now: number = Date.now()): { id: string; entry: ReviewEntry }[] {
      return Object.entries(reviews)
        .filter(([, e]) => e.nextDueAt <= now)
        .map(([id, entry]) => ({ id, entry }))
        .sort((a, b) => a.entry.nextDueAt - b.entry.nextDueAt);
    },
    /** Summary for badges/dashboards. */
    reviewSummary(now: number = Date.now()): ReviewSummary {
      let dueNow = 0;
      let upcoming = 0;
      for (const e of Object.values(reviews)) {
        if (e.nextDueAt <= now) dueNow++;
        else upcoming++;
      }
      return { total: dueNow + upcoming, dueNow, upcoming };
    },

    /* ---- notes ---- */
    notes,
    getNote(trackSlug: string, lessonSlug: string): string {
      return notes[`${trackSlug}/${lessonSlug}`] ?? "";
    },
    setNote(trackSlug: string, lessonSlug: string, text: string) {
      const key = `${trackSlug}/${lessonSlug}`;
      const next = { ...notes };
      if (text.trim()) next[key] = text;
      else delete next[key];
      setNotes(next);
    },
    /** For the /progress dashboard etc. */
    allNotes(): { trackSlug: string; lessonSlug: string; text: string }[] {
      return Object.entries(notes).map(([k, text]) => {
        const [trackSlug, lessonSlug] = k.split("/");
        return { trackSlug, lessonSlug, text };
      });
    },

    /* ---- reset ---- */
    resetReviews() {
      setReviews({});
    },
    resetNotes() {
      setNotes({});
    },
  };
}

/** Stable id for a quiz block at a specific position in a lesson. */
export function quizId(trackSlug: string, lessonSlug: string, index: number): string {
  return `quiz:${trackSlug}/${lessonSlug}#${index}`;
}
