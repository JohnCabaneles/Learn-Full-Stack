import Link from "next/link";
import { tracks } from "@/lib/curriculum";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-cyan-400 to-violet-500 text-2xl shadow-xl shadow-cyan-500/20">
        {"</>"}
      </span>
      <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-cyan-400">
        404 — page not found
      </p>
      <h1 className="mt-2 text-3xl font-bold text-white">
        That page took a wrong turn.
      </h1>
      <p className="mt-3 text-slate-400">
        The link might be old, or the lesson slug doesn&apos;t exist. Here&apos;s the way back.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
        >
          Go home
        </Link>
        <Link
          href="/tracks"
          className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/5"
        >
          Browse all tracks
        </Link>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {tracks.map((t) => (
          <Link
            key={t.slug}
            href={`/tracks/${t.slug}`}
            className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-sm text-slate-300 transition hover:border-white/20 hover:bg-white/[0.05]"
          >
            {t.emoji} {t.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
