import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tracks, getTrack, lessonCount, lessonLevel, moduleLevel } from "@/lib/curriculum";
import { TrackProgress, LessonCheck } from "@/components/progress-ui";
import { LevelTag } from "@/components/level-tag";
import { PrereqBanner } from "@/components/prereq-banner";

export function generateStaticParams() {
  return tracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) return { title: "Track not found" };
  return { title: track.title, description: track.description };
}

export default async function TrackPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  const total = lessonCount(track);
  const prereqs = track.prerequisites
    .map((s) => getTrack(s))
    .filter(Boolean) as NonNullable<ReturnType<typeof getTrack>>[];
  const firstLesson = track.modules[0]?.lessons[0];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-300">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/tracks" className="hover:text-slate-300">
          Tracks
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">{track.title}</span>
      </nav>

      {/* Header */}
      <header className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
        <div
          className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-linear-to-br ${track.gradient} text-3xl shadow-xl`}
        >
          {track.emoji}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">{track.title}</h1>
          <p className="mt-1 text-lg text-slate-400">{track.tagline}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="rounded-full bg-white/5 px-2 py-0.5 text-slate-300">
              {track.level}
            </span>
            <span>{total} lessons</span>
            <span>·</span>
            <span>~{track.hours}h track</span>
            {prereqs.length > 0 && (
              <span className="text-slate-600">
                ·{" "}
                <span className="text-slate-500">recommended first: </span>
                {prereqs.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 && ", "}
                    <Link href={`/tracks/${p.slug}`} className="text-cyan-400 hover:text-cyan-300">
                      {p.title}
                    </Link>
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
      </header>

      <p className="mt-5 max-w-2xl text-slate-300">{track.description}</p>

      <PrereqBanner
        prereqSlugs={track.prerequisites}
        currentTrackTitle={track.title}
      />

      <div className="mt-6 max-w-md">
        <TrackProgress trackSlug={track.slug} total={total} />
      </div>

      {firstLesson && (
        <div className="mt-6">
          <Link
            href={`/tracks/${track.slug}/${firstLesson.slug}`}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
          >
            Start: {firstLesson.title} →
          </Link>
        </div>
      )}

      {/* Modules — the whole course, basics → advanced */}
      <section className="mt-12">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Course modules
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          The whole {track.title} curriculum — every lesson, basics through advanced. Pick up
          where you left off.
        </p>
        {track.modules.map((mod, mi) => (
          <div
            key={mod.slug}
            className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
          >
            <div className="border-b border-white/5 px-5 py-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/5 text-xs font-bold text-slate-400">
                  {mi + 1}
                </span>
                <h3 className="font-semibold text-slate-100">{mod.title}</h3>
                <LevelTag level={moduleLevel(mod)} size="sm" />
                <span className="text-xs text-slate-600">{mod.lessons.length} lessons</span>
              </div>
              <p className="mt-1 text-sm text-slate-400">{mod.summary}</p>
            </div>
            <ol className="divide-y divide-white/5">
              {mod.lessons.map((lesson, i) => (
                <li key={lesson.slug}>
                  <Link
                    href={`/tracks/${track.slug}/${lesson.slug}`}
                    className="flex items-center gap-4 px-5 py-3.5 transition hover:bg-white/[0.03]"
                  >
                    <LessonCheck trackSlug={track.slug} lessonSlug={lesson.slug} />
                    <span className="w-6 shrink-0 text-center text-sm font-medium text-slate-600">
                      {i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-slate-100">{lesson.title}</span>
                      <span className="block truncate text-sm text-slate-500">{lesson.summary}</span>
                    </span>
                    <span className="hidden shrink-0 sm:block">
                      <LevelTag level={lessonLevel(lesson)} size="sm" />
                    </span>
                    <span className="hidden shrink-0 text-xs text-slate-600 sm:block">
                      {lesson.minutes} min
                    </span>
                    <span className="shrink-0 text-slate-600">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      {/* Hands-on projects */}
      {track.projects && track.projects.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Build it — projects
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Reading earns understanding; building earns the skill. Each project has a brief,
            a checklist that says it&apos;s done, and a couple of stretch goals.
          </p>
          <div className="mt-5 space-y-4">
            {track.projects.map((p) => (
              <article
                key={p.slug}
                className="rounded-2xl border border-white/10 bg-linear-to-br from-cyan-500/[0.04] to-violet-500/[0.04] p-5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                  <LevelTag level={p.level} size="sm" />
                </div>
                <p className="mt-1 text-sm text-slate-400">{p.summary}</p>
                <p className="mt-3 text-sm text-slate-300">{p.brief}</p>

                <details className="mt-4 group" open>
                  <summary className="cursor-pointer list-none">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      Definition of done
                    </span>
                    <span className="ml-2 text-xs text-slate-600 group-open:hidden">
                      (click to expand)
                    </span>
                  </summary>
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                    {p.criteria.map((c, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </details>

                {p.stretch && p.stretch.length > 0 && (
                  <details className="mt-3 group">
                    <summary className="cursor-pointer list-none">
                      <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">
                        Stretch goals
                      </span>
                    </summary>
                    <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
                      {p.stretch.map((s, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}

                {p.starter && (
                  <p className="mt-3 text-xs text-slate-500">
                    <span className="text-slate-400">Start with:</span> {p.starter}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Nav to other tracks */}
      <section className="mt-12 border-t border-white/10 pt-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Other tracks
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {tracks
            .filter((t) => t.slug !== track.slug)
            .map((t) => (
              <Link
                key={t.slug}
                href={`/tracks/${t.slug}`}
                className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-sm text-slate-300 transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                {t.emoji} {t.title}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
