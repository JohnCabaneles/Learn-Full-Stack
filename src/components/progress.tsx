"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "lf:completed-lessons";
const LAST_KEY = "lf:last-lesson";

export type LastLesson = { trackSlug: string; lessonSlug: string };

type State = { completed: Set<string>; lastLesson: LastLesson | null };

const key = (t: string, l: string) => `${t}/${l}`;

/* --------------------------------------------------------------------- */
/* A tiny module-level store, read with useSyncExternalStore.             */
/* localStorage is the source of truth; this mirrors it for React.       */
/* --------------------------------------------------------------------- */

const serverSnapshot: State = { completed: new Set(), lastLesson: null };

const listeners = new Set<() => void>();
let snapshot: State = serverSnapshot;
let loaded = false;

function loadOnce() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  let completed = new Set<string>();
  let lastLesson: LastLesson | null = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) completed = new Set(JSON.parse(raw) as string[]);
  } catch {
    /* ignore corrupt storage */
  }
  try {
    const raw = localStorage.getItem(LAST_KEY);
    if (raw) lastLesson = JSON.parse(raw) as LastLesson;
  } catch {
    /* ignore */
  }
  // Always a fresh object so the snapshot reference changes after load.
  snapshot = { completed, lastLesson };
}

function emit() {
  for (const l of listeners) l();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  // Reflect changes made in other tabs.
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === LAST_KEY) {
      loaded = false;
      loadOnce();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): State {
  loadOnce();
  return snapshot;
}

function getServerSnapshot(): State {
  return serverSnapshot;
}

function setCompleted(next: Set<string>) {
  snapshot = { ...snapshot, completed: next };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
  } catch {
    /* storage may be unavailable */
  }
  emit();
}

function setLastLesson(next: LastLesson | null) {
  snapshot = { ...snapshot, lastLesson: next };
  try {
    if (next) localStorage.setItem(LAST_KEY, JSON.stringify(next));
    else localStorage.removeItem(LAST_KEY);
  } catch {
    /* storage may be unavailable */
  }
  emit();
}

/* --------------------------------------------------------------------- */

type ProgressContextValue = {
  /** set of "trackSlug/lessonSlug" keys */
  completed: Set<string>;
  isDone: (trackSlug: string, lessonSlug: string) => boolean;
  toggle: (trackSlug: string, lessonSlug: string) => void;
  completedInTrack: (trackSlug: string) => number;
  reset: () => void;
  /** most recently opened lesson, for "continue learning" */
  lastLesson: LastLesson | null;
  recordVisit: (trackSlug: string, lessonSlug: string) => void;
  /** false during SSR / first paint, true once localStorage has been read */
  hydrated: boolean;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = state !== serverSnapshot;

  const value = useMemo<ProgressContextValue>(() => {
    const { completed, lastLesson } = state;
    return {
      completed,
      lastLesson,
      hydrated,
      isDone: (t, l) => completed.has(key(t, l)),
      toggle: (t, l) => {
        const next = new Set(completed);
        const k = key(t, l);
        if (next.has(k)) next.delete(k);
        else next.add(k);
        setCompleted(next);
      },
      completedInTrack: (t) =>
        [...completed].filter((k) => k.startsWith(`${t}/`)).length,
      recordVisit: (t, l) => {
        if (lastLesson && lastLesson.trackSlug === t && lastLesson.lessonSlug === l) return;
        setLastLesson({ trackSlug: t, lessonSlug: l });
      },
      reset: () => {
        setCompleted(new Set());
        setLastLesson(null);
      },
    };
  }, [state, hydrated]);

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
