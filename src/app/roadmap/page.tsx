import type { Metadata } from "next";
import Link from "next/link";
import { fullStackPath, supportingPath, getTrack, lessonCount } from "@/lib/curriculum";
import { TrackProgress } from "@/components/progress-ui";

export const metadata: Metadata = {
  title: "The full-stack roadmap",
  description:
    "A recommended order for learning full-stack web development — from HTML & CSS to React, TypeScript, Node.js, SQL, and Python — plus the supporting skills tracks tying it together.",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-300">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">Roadmap</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold text-white">The full-stack roadmap</h1>
      <p className="mt-3 max-w-2xl text-slate-400">
        &quot;Full-stack&quot; just means you can build the whole thing: the part users see (the
        frontend) and the part that stores and serves data (the backend). You don&apos;t need
        every track to start building — but here&apos;s a sane order that builds on itself.
      </p>

      {/* The ordered path */}
      <ol className="mt-10 space-y-4">
        {fullStackPath.map((step, i) => {
          const track = getTrack(step.trackSlug)!;
          const lessons = lessonCount(track);
          const isLast = i === fullStackPath.length - 1;
          return (
            <li key={track.slug} className="relative pl-12">
              {/* connector line */}
              {!isLast && (
                <span className="absolute left-[1.1rem] top-10 bottom-[-1rem] w-px bg-white/10" />
              )}
              <span className="absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-slate-950 text-sm font-bold text-slate-300">
                {i + 1}
              </span>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex flex-wrap items-start gap-3">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br ${track.gradient} text-lg`}
                  >
                    {track.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <h2 className="text-lg font-semibold text-white">{track.title}</h2>
                      <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-slate-400">
                        {track.level}
                      </span>
                      <span className="text-xs text-slate-600">
                        {lessons} lessons · ~{track.hours}h
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-400">{step.why}</p>
                  </div>
                  <Link
                    href={`/tracks/${track.slug}`}
                    className="shrink-0 rounded-lg bg-white/10 px-3 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-white/15"
                  >
                    Open →
                  </Link>
                </div>
                <div className="mt-4 max-w-xs">
                  <TrackProgress trackSlug={track.slug} total={lessons} />
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {track.modules.map((m) => (
                    <span
                      key={m.slug}
                      className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 text-xs text-slate-400"
                    >
                      {m.title}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Supporting skills */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-white">Skills that tie it all together</h2>
        <p className="mt-2 max-w-2xl text-slate-400">
          These six aren&apos;t tied to one language — you&apos;ll lean on them across every track
          above. Each one is now its own intro module of interactive lessons (flip cards,
          step-throughs, predict-the-output) — here&apos;s a sensible order to pick them up.
        </p>
        <ol className="mt-8 space-y-4">
          {supportingPath.map((step, i) => {
            const track = getTrack(step.trackSlug)!;
            const lessons = lessonCount(track);
            const isLast = i === supportingPath.length - 1;
            return (
              <li key={track.slug} className="relative pl-12">
                {!isLast && (
                  <span className="absolute left-[1.1rem] top-10 bottom-[-1rem] w-px bg-white/10" />
                )}
                <span className="absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-slate-950 text-sm font-bold text-slate-300">
                  {String.fromCharCode(65 + i)}
                </span>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex flex-wrap items-start gap-3">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br ${track.gradient} text-lg`}
                    >
                      {track.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <h3 className="text-lg font-semibold text-white">{track.title}</h3>
                        <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-slate-400">
                          {track.level}
                        </span>
                        <span className="text-xs text-slate-600">
                          {lessons} lessons · ~{track.hours}h
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-400">{step.why}</p>
                    </div>
                    <Link
                      href={`/tracks/${track.slug}`}
                      className="shrink-0 rounded-lg bg-white/10 px-3 py-1.5 text-sm font-medium text-slate-100 transition hover:bg-white/15"
                    >
                      Open →
                    </Link>
                  </div>
                  <div className="mt-4 max-w-xs">
                    <TrackProgress trackSlug={track.slug} total={lessons} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {track.modules.map((m) => (
                      <span
                        key={m.slug}
                        className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 text-xs text-slate-400"
                      >
                        {m.title}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Capstone idea */}
      <section className="mt-14 rounded-2xl border border-white/10 bg-linear-to-br from-cyan-500/10 to-violet-500/10 p-6">
        <h2 className="text-xl font-bold text-white">Where this is heading: a capstone</h2>
        <p className="mt-2 max-w-2xl text-slate-300">
          Once you&apos;ve worked through the intro modules, build something that uses all of it: a
          small full-stack app — say a notes or task manager — with a React frontend, a typed API
          (Node/Express or FastAPI), a SQL database, login, and a real deployment. That project,
          not a certificate, is what makes the skills stick.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/tracks/html-css/how-the-web-works"
            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
          >
            Start at lesson one →
          </Link>
          <Link
            href="/tracks"
            className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/5"
          >
            Browse all tracks
          </Link>
        </div>
      </section>
    </div>
  );
}
