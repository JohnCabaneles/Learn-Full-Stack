import type { Block } from "@/lib/curriculum";
import { Quiz } from "@/components/quiz";
import { CodeBlock } from "@/components/code-block";
import { InlineCode } from "@/components/inline-code";
import { FlipCards, Steps, TryIt } from "@/components/interactive";
import { Lab } from "@/components/lab";

const calloutStyles: Record<
  "tip" | "info" | "warn",
  { wrap: string; label: string; icon: string }
> = {
  tip: {
    wrap: "border-emerald-500/30 bg-emerald-500/5",
    label: "text-emerald-300",
    icon: "💡",
  },
  info: {
    wrap: "border-sky-500/30 bg-sky-500/5",
    label: "text-sky-300",
    icon: "ℹ️",
  },
  warn: {
    wrap: "border-amber-500/30 bg-amber-500/5",
    label: "text-amber-300",
    icon: "⚠️",
  },
};

export function LessonBody({
  blocks,
  trackSlug,
  lessonSlug,
}: {
  blocks: Block[];
  trackSlug: string;
  lessonSlug: string;
}) {
  let quizIndex = 0;
  return (
    <div className="space-y-5 text-[15px] leading-7 text-slate-300">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h":
            return (
              <h2
                key={i}
                className="scroll-mt-20 pt-5 text-lg font-semibold text-slate-100"
              >
                {block.text}
              </h2>
            );
          case "p":
            return (
              <p key={i}>
                <InlineCode text={block.text} />
              </p>
            );
          case "list":
            return (
              <ul key={i} className="ml-1 space-y-1.5">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                    <span>
                      <InlineCode text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="ml-1 space-y-1.5">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-semibold text-slate-300">
                      {j + 1}
                    </span>
                    <span className="pt-px">
                      <InlineCode text={item} />
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "code":
            return <CodeBlock key={i} lang={block.lang} code={block.code} />;
          case "callout": {
            const s = calloutStyles[block.variant];
            return (
              <div key={i} className={`rounded-xl border px-4 py-3.5 ${s.wrap}`}>
                <div className={`mb-1 text-xs font-semibold uppercase tracking-wider ${s.label}`}>
                  {s.icon}{" "}
                  {block.variant === "warn"
                    ? "Watch out"
                    : block.variant === "tip"
                      ? "Tip"
                      : "Good to know"}
                </div>
                <div className="text-sm text-slate-300">
                  <InlineCode text={block.text} />
                </div>
              </div>
            );
          }
          case "quiz": {
            const idx = quizIndex++;
            return (
              <Quiz
                key={i}
                trackSlug={trackSlug}
                lessonSlug={lessonSlug}
                index={idx}
                question={block.question}
                options={block.options}
                answer={block.answer}
                explanation={block.explanation}
              />
            );
          }
          case "flip":
            return <FlipCards key={i} title={block.title} cards={block.cards} />;
          case "steps":
            return <Steps key={i} title={block.title} items={block.items} />;
          case "try":
            return (
              <TryIt
                key={i}
                label={block.label}
                prompt={block.prompt}
                lang={block.lang}
                question={block.question}
                reveal={block.reveal}
              />
            );
          case "lab":
            return (
              <Lab
                key={i}
                title={block.title}
                html={block.html}
                css={block.css}
                js={block.js}
                instructions={block.instructions}
              />
            );
        }
      })}
    </div>
  );
}
