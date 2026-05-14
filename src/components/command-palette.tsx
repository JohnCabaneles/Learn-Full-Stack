"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { tracks, glossary } from "@/lib/curriculum";

/* --------------------------------------------------------------------- */
/* Search index — built once per page load.                                */
/* --------------------------------------------------------------------- */

type Result = {
  /** unique key */
  k: string;
  /** href to navigate to */
  href: string;
  /** kind shown as a chip */
  kind: "Lesson" | "Track" | "Project" | "Term" | "Page";
  /** primary line */
  title: string;
  /** secondary line */
  subtitle?: string;
  /** lowercased haystack the query is matched against */
  hay: string;
};

function buildIndex(): Result[] {
  const out: Result[] = [];

  // Tracks + their lessons + projects.
  for (const t of tracks) {
    out.push({
      k: `track:${t.slug}`,
      href: `/tracks/${t.slug}`,
      kind: "Track",
      title: `${t.emoji} ${t.title}`,
      subtitle: t.tagline,
      hay: `${t.title} ${t.short} ${t.tagline} ${t.description}`.toLowerCase(),
    });
    for (const m of t.modules) {
      for (const l of m.lessons) {
        out.push({
          k: `lesson:${t.slug}/${l.slug}`,
          href: `/tracks/${t.slug}/${l.slug}`,
          kind: "Lesson",
          title: l.title,
          subtitle: `${t.title} · ${m.title}`,
          hay: `${l.title} ${l.summary} ${m.title} ${t.title}`.toLowerCase(),
        });
      }
    }
    if (t.projects) {
      for (const p of t.projects) {
        out.push({
          k: `project:${t.slug}/${p.slug}`,
          href: `/tracks/${t.slug}#build-it`,
          kind: "Project",
          title: p.title,
          subtitle: `${t.title} project · ${p.summary}`,
          hay: `${p.title} ${p.summary} ${p.brief} ${t.title}`.toLowerCase(),
        });
      }
    }
  }

  // Glossary terms.
  for (const e of glossary) {
    out.push({
      k: `term:${e.term}`,
      href: `/glossary#${e.term
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")}`,
      kind: "Term",
      title: e.term,
      subtitle: e.definition.length > 90 ? e.definition.slice(0, 90) + "…" : e.definition,
      hay: `${e.term} ${e.definition} ${(e.aliases ?? []).join(" ")}`.toLowerCase(),
    });
  }

  // Top-level pages.
  for (const p of [
    { href: "/", title: "Home", sub: "Landing page" },
    { href: "/tracks", title: "All tracks", sub: "Browse every track" },
    { href: "/roadmap", title: "The full-stack roadmap", sub: "Recommended order + supporting skills" },
    { href: "/progress", title: "Progress", sub: "Your completed lessons + per-track bars" },
    { href: "/review", title: "Review", sub: "Spaced-repetition queue for past quizzes" },
    { href: "/glossary", title: "Glossary", sub: "Plain definitions for the jargon" },
  ]) {
    out.push({
      k: `page:${p.href}`,
      href: p.href,
      kind: "Page",
      title: p.title,
      subtitle: p.sub,
      hay: `${p.title} ${p.sub}`.toLowerCase(),
    });
  }
  return out;
}

const kindStyles: Record<Result["kind"], string> = {
  Lesson: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
  Track: "bg-violet-500/10 text-violet-300 border-violet-500/30",
  Project: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  Term: "bg-slate-500/10 text-slate-300 border-slate-400/30",
  Page: "bg-amber-500/10 text-amber-300 border-amber-500/30",
};

function scoreMatch(r: Result, q: string): number {
  // Light scoring: title match > subtitle > body. Substring only — no fancy fuzzy.
  if (!q) return 0;
  const title = r.title.toLowerCase();
  if (title === q) return 100;
  if (title.startsWith(q)) return 80;
  if (title.includes(q)) return 60;
  const sub = (r.subtitle ?? "").toLowerCase();
  if (sub.includes(q)) return 40;
  if (r.hay.includes(q)) return 20;
  return 0;
}

/* --------------------------------------------------------------------- */
/* Component                                                               */
/* --------------------------------------------------------------------- */

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Built once.
  const index = useMemo(() => buildIndex(), []);

  // Read-only mirror so the keydown handler can branch on `open` without
  // re-binding the listener on every toggle.
  const openRef = useRef(false);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Global ⌘K / Ctrl-K toggle. Reset query state here (in an event handler),
  // so the dialog mounts fresh — no setState-in-effect cascade.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const isToggle = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (isToggle) {
        e.preventDefault();
        if (openRef.current) {
          setOpen(false);
        } else {
          setQ("");
          setActive(0);
          setOpen(true);
        }
        return;
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Focus the input once the dialog is open. No setState here.
  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) {
      // No query — show pages + a sample of tracks.
      return index
        .filter((r) => r.kind === "Page" || r.kind === "Track")
        .slice(0, 16);
    }
    return index
      .map((r) => ({ r, s: scoreMatch(r, query) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((x) => x.r);
  }, [q, index]);

  function go(r: Result) {
    setOpen(false);
    router.push(r.href);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const r = results[active];
      if (r) go(r);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh] pb-4"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <span className="text-slate-500">⌘K</span>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search lessons, tracks, terms, pages…"
            className="flex-1 bg-transparent text-[15px] text-slate-100 outline-none placeholder:text-slate-600"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded px-2 py-0.5 text-xs text-slate-500 transition hover:text-slate-200"
          >
            Esc
          </button>
        </div>
        <ul className="max-h-[60vh] overflow-y-auto">
          {results.length === 0 ? (
            <li className="px-4 py-6 text-sm text-slate-500">No matches. Try a different word.</li>
          ) : (
            results.map((r, i) => (
              <li key={r.k}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition ${
                    i === active ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${kindStyles[r.kind]}`}
                  >
                    {r.kind}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-slate-100">
                      {r.title}
                    </span>
                    {r.subtitle && (
                      <span className="block truncate text-xs text-slate-500">
                        {r.subtitle}
                      </span>
                    )}
                  </span>
                  <span className="hidden text-[11px] text-slate-600 sm:inline">↵</span>
                </button>
              </li>
            ))
          )}
        </ul>
        <div className="flex items-center justify-between border-t border-white/5 px-4 py-2 text-[11px] text-slate-600">
          <span>↑↓ to move · ↵ to open · Esc to close</span>
          <span>{results.length} result{results.length === 1 ? "" : "s"}</span>
        </div>
      </div>
    </div>
  );
}
