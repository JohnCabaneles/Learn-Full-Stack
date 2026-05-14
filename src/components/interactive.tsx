"use client";

import { useState } from "react";
import { InlineCode } from "@/components/inline-code";

/* --------------------------------------------------------------------- */
/* Flip cards — tap to reveal the back. Great for commands, status codes. */
/* --------------------------------------------------------------------- */

export function FlipCards({
  title,
  cards,
}: {
  title?: string;
  cards: { front: string; back: string }[];
}) {
  return (
    <div className="my-6">
      {title && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          🃏 {title}
        </p>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        {cards.map((c, i) => (
          <FlipCard key={i} front={c.front} back={c.back} />
        ))}
      </div>
    </div>
  );
}

function FlipCard({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
      className={`flex min-h-[6.25rem] flex-col rounded-xl border px-4 py-3 text-left text-sm transition ${
        flipped
          ? "border-cyan-500/40 bg-cyan-500/[0.08] text-slate-200"
          : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/20 hover:bg-white/[0.06]"
      }`}
    >
      <span className="leading-6">
        <InlineCode text={flipped ? back : front} />
      </span>
      <span
        className={`mt-auto pt-2 text-[11px] ${
          flipped ? "text-cyan-400/70" : "text-slate-600"
        }`}
      >
        {flipped ? "↩ tap to flip back" : "tap to flip ↦"}
      </span>
    </button>
  );
}

/* --------------------------------------------------------------------- */
/* Steps — reveal one step at a time, like a guided walk-through.          */
/* --------------------------------------------------------------------- */

export function Steps({
  title,
  items,
}: {
  title?: string;
  items: { label: string; detail: string }[];
}) {
  const total = items.length;
  const [shown, setShown] = useState(1);
  const done = shown >= total;

  return (
    <div className="my-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
          🪜 {title ?? "Step by step"}
        </span>
        <span className="text-xs tabular-nums text-slate-500">
          {Math.min(shown, total)} / {total}
        </span>
      </div>
      <ol className="space-y-3">
        {items.slice(0, shown).map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-xs font-semibold text-cyan-300">
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className="font-medium text-slate-100">
                <InlineCode text={item.label} />
              </p>
              <p className="mt-0.5 text-sm text-slate-400">
                <InlineCode text={item.detail} />
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex items-center gap-3">
        {!done ? (
          <>
            <button
              type="button"
              onClick={() => setShown((n) => Math.min(n + 1, total))}
              className="rounded-lg bg-white/10 px-3 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-white/15"
            >
              Next step →
            </button>
            <button
              type="button"
              onClick={() => setShown(total)}
              className="text-xs text-slate-500 underline underline-offset-2 hover:text-slate-300"
            >
              show all
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setShown(1)}
            className="text-xs text-slate-500 underline underline-offset-2 hover:text-slate-300"
          >
            ↺ replay
          </button>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------- */
/* TryIt — show a snippet, ask the reader to predict, then reveal.         */
/* --------------------------------------------------------------------- */

export function TryIt({
  label,
  prompt,
  lang,
  question,
  reveal,
}: {
  label?: string;
  prompt: string;
  lang?: string;
  question: string;
  reveal: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="my-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">
          🔮 {label ?? "Predict it"}
        </span>
        {lang && (
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-600">
            {lang}
          </span>
        )}
      </div>
      <pre className="overflow-x-auto rounded-lg border border-white/5 bg-[#0b1120] px-4 py-3">
        <code className="block whitespace-pre font-mono text-[0.8rem] leading-relaxed text-slate-300">
          {prompt}
        </code>
      </pre>
      <p className="mt-3 text-sm font-medium text-slate-100">
        <InlineCode text={question} />
      </p>
      {open ? (
        <div className="mt-3 rounded-lg border border-violet-500/30 bg-violet-500/[0.08] px-4 py-3 text-sm text-slate-200">
          <InlineCode text={reveal} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-2 block text-xs text-slate-500 underline underline-offset-2 hover:text-slate-300"
          >
            hide
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-3 rounded-lg bg-violet-500/20 px-3.5 py-1.5 text-sm font-medium text-violet-100 transition hover:bg-violet-500/30"
        >
          Reveal the answer
        </button>
      )}
    </div>
  );
}
