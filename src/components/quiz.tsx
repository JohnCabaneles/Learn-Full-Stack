"use client";

import { useState } from "react";
import { useLearningState, quizId } from "@/components/learning-state";

export function Quiz({
  trackSlug,
  lessonSlug,
  index,
  question,
  options,
  answer,
  explanation,
}: {
  trackSlug: string;
  lessonSlug: string;
  /** Position of this quiz in the lesson body — produces a stable id. */
  index: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const { recordAnswer } = useLearningState();
  const revealed = picked !== null;
  const correct = picked === answer;

  function pick(i: number) {
    if (revealed) return;
    setPicked(i);
    recordAnswer(quizId(trackSlug, lessonSlug, index), i === answer);
  }

  return (
    <div className="my-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
        <span>✦ Quick check</span>
      </div>
      <p className="font-medium text-slate-100">{question}</p>
      <div className="mt-4 grid gap-2">
        {options.map((opt, i) => {
          const isAnswer = i === answer;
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
              disabled={revealed}
              onClick={() => pick(i)}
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
          className={`mt-4 rounded-lg border px-4 py-3 text-sm ${
            correct
              ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-100"
              : "border-amber-500/30 bg-amber-500/5 text-amber-100"
          }`}
        >
          <strong>{correct ? "Correct! " : "Not quite. "}</strong>
          {explanation}
          {!correct && (
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="ml-2 underline underline-offset-2 hover:no-underline"
            >
              Try again
            </button>
          )}
          <p className="mt-2 text-xs text-slate-500">
            Scheduled for review — see <a href="/review" className="text-cyan-400 hover:text-cyan-300">/review</a> tomorrow.
          </p>
        </div>
      )}
    </div>
  );
}
