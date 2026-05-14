import { InlineCode } from "@/components/inline-code";

/** End-of-lesson recap card — 2-4 bullets meant for active recall. */
export function LessonRecap({ items }: { items: string[] }) {
  return (
    <section className="my-8 rounded-2xl border border-cyan-500/20 bg-linear-to-br from-cyan-500/[0.06] to-violet-500/[0.04] p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
        ✦ Remember this
      </p>
      <ul className="mt-3 space-y-2 text-[15px] text-slate-200">
        {items.map((t, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
            <span>
              <InlineCode text={t} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
