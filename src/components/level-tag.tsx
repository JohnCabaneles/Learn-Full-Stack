import type { Level } from "@/lib/curriculum";

const styles: Record<Level, { cls: string; dot: string }> = {
  Basics: {
    cls: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
  Intermediate: {
    cls: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    dot: "bg-amber-400",
  },
  Advanced: {
    cls: "border-rose-500/40 bg-rose-500/10 text-rose-300",
    dot: "bg-rose-400",
  },
};

/** A small pill showing a difficulty tier. `size="sm"` is for dense lists. */
export function LevelTag({ level, size = "md" }: { level: Level; size?: "sm" | "md" }) {
  const s = styles[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${s.cls} ${
        size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {level}
    </span>
  );
}

/** Just the colored dot — for ultra-dense spots like the sidebar. */
export function LevelDot({ level }: { level: Level }) {
  return (
    <span
      title={level}
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${styles[level].dot}`}
    />
  );
}
