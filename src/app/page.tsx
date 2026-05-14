import Link from "next/link";
import {
  tracks,
  coreTracks,
  supportingTracks,
  lessonCount,
  getTrack,
  fullStackPath,
} from "@/lib/curriculum";
import { TrackCard } from "@/components/track-card";
import { ResumeCard } from "@/components/progress-ui";

export default function HomePage() {
  const totalLessons = tracks.reduce((n, t) => n + lessonCount(t), 0);
  const totalHours = tracks.reduce((n, t) => n + t.hours, 0);

  return (
    <div>
      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {tracks.length} learning tracks · {totalLessons} lessons · code, quizzes &amp; progress tracking
        </div>
        <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          Learn{" "}
          <span className="bg-linear-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
            full-stack web development
          </span>{" "}
          — one clear path, your pace.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-400">
          Start with a single HTML tag and work your way to shipping an app with a
          database behind it. Pick a language, follow the roadmap, and check off
          lessons as you go.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/tracks/html-css/how-the-web-works"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
          >
            Start the first lesson →
          </Link>
          <Link
            href="/roadmap"
            className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/5"
          >
            See the full-stack roadmap
          </Link>
        </div>
        <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-4 text-center">
          {[
            { v: String(tracks.length), l: "learning tracks" },
            { v: String(totalLessons), l: "hands-on lessons" },
            { v: `${totalHours}h+`, l: "of guided material" },
          ].map((s) => (
            <div
              key={s.l}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <dt className="text-2xl font-bold text-white">{s.v}</dt>
              <dd className="mt-0.5 text-xs text-slate-400">{s.l}</dd>
            </div>
          ))}
        </dl>

        <ResumeCard className="mt-10 max-w-2xl" />
      </section>

      {/* The path */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">The recommended path</h2>
            <p className="mt-1 text-slate-400">
              New to this? Follow these in order. Already know some? Jump straight to a track.
            </p>
          </div>
          <Link
            href="/roadmap"
            className="hidden shrink-0 text-sm font-medium text-cyan-400 hover:text-cyan-300 sm:block"
          >
            Detailed roadmap →
          </Link>
        </div>
        <ol className="mt-6 grid gap-3 md:grid-cols-2">
          {fullStackPath.map((step, i) => {
            const track = getTrack(step.trackSlug)!;
            return (
              <li key={step.trackSlug}>
                <Link
                  href={`/tracks/${track.slug}`}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-sm font-bold text-slate-400">
                    {i + 1}
                  </span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-linear-to-br ${track.gradient} text-base`}
                  >
                    {track.emoji}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium text-slate-100">{track.title}</span>
                    <span className="block truncate text-sm text-slate-500">{step.why}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Language & framework tracks */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-bold text-white">Language &amp; framework tracks</h2>
        <p className="mt-1 text-slate-400">
          Each track opens with a real intro module plus a roadmap of what comes next.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreTracks.map((track) => (
            <TrackCard key={track.slug} track={track} />
          ))}
        </div>
      </section>

      {/* Supporting skills tracks */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Skills that tie it all together</h2>
            <p className="mt-1 text-slate-400">
              The cross-cutting skills every full-stack dev needs — now full tracks of their own,
              with interactive lessons (flip cards, step-throughs, predict-the-output).
            </p>
          </div>
          <Link
            href="/roadmap"
            className="hidden shrink-0 text-sm font-medium text-cyan-400 hover:text-cyan-300 sm:block"
          >
            See the order →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {supportingTracks.map((track) => (
            <TrackCard key={track.slug} track={track} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="text-2xl font-bold text-white">How this site works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: "📚",
              title: "Read short, focused lessons",
              body: "Every lesson is bite-sized: a concept, real code you can copy, and a tip or gotcha from practice.",
            },
            {
              icon: "✦",
              title: "Interact, don't just read",
              body: "Flip cards, click-through walk-throughs, and predict-the-output puzzles — plus a quick quiz at the end to check it clicked.",
            },
            {
              icon: "✅",
              title: "Track your progress",
              body: "Mark lessons complete and watch each track's bar fill up. Everything is saved in your browser — no account needed.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <div className="text-2xl">{f.icon}</div>
              <h3 className="mt-3 font-semibold text-slate-100">{f.title}</h3>
              <p className="mt-1.5 text-sm text-slate-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
