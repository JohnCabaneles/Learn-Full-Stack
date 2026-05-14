import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  tracks,
  getLesson,
  lessonCount,
  lessonLevel,
  moduleLevel,
  getLessonPractice,
} from "@/lib/curriculum";
import { LessonBody } from "@/components/lesson-body";
import { LessonRecap } from "@/components/lesson-recap";
import { LessonNotes } from "@/components/lesson-notes";
import { LevelTag, LevelDot } from "@/components/level-tag";
import { PracticePane } from "@/components/practice-pane";
import {
  CompleteLessonButton,
  LessonCheck,
  LessonVisitTracker,
} from "@/components/progress-ui";

export function generateStaticParams() {
  return tracks.flatMap((t) =>
    t.modules.flatMap((m) =>
      m.lessons.map((l) => ({ slug: t.slug, lesson: l.slug })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}): Promise<Metadata> {
  const { slug, lesson } = await params;
  const found = getLesson(slug, lesson);
  if (!found) return { title: "Lesson not found" };
  return {
    title: `${found.lesson.title} — ${found.track.title}`,
    description: found.lesson.summary,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}) {
  const { slug, lesson } = await params;
  const found = getLesson(slug, lesson);
  if (!found) notFound();
  const { track, module: mod, lesson: current, prev, next, nextModule } = found;

  const lessonIndex = mod.lessons.findIndex((l) => l.slug === current.slug);
  const upcoming = mod.lessons.slice(lessonIndex + 1);
  const modIndex = track.modules.findIndex((m) => m.slug === mod.slug);
  const laterModules = track.modules.slice(modIndex + 1);
  const total = lessonCount(track);
  const crossingModule = !!next && nextModule?.slug !== mod.slug;
  const practice = getLessonPractice(current, track);

  return (
    <div className="mx-auto max-w-[110rem] px-4 py-8 sm:px-6 lg:py-10">
      <LessonVisitTracker trackSlug={track.slug} lessonSlug={current.slug} />

      {/* Breadcrumb (full width) */}
      <nav className="text-sm text-slate-500">
        <Link href="/tracks" className="hover:text-slate-300">
          Tracks
        </Link>
        <span className="mx-2">/</span>
        <Link href={`/tracks/${track.slug}`} className="hover:text-slate-300">
          {track.title}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">{current.title}</span>
      </nav>

      {/* Header (full width) */}
      <header className="mt-5">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-cyan-400">
          <span
            className={`grid h-6 w-6 place-items-center rounded-md bg-linear-to-br ${track.gradient} text-xs`}
          >
            {track.emoji}
          </span>
          <span className="flex flex-wrap items-center gap-x-2">
            <span>{mod.title}</span>
            <LevelTag level={moduleLevel(mod)} size="sm" />
            <span className="text-slate-500">·</span>
            <span>
              Lesson {lessonIndex + 1} of {mod.lessons.length}
            </span>
          </span>
        </div>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          {current.title}
        </h1>
        <p className="mt-2 max-w-3xl text-lg text-slate-400">{current.summary}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600">
          <LevelTag level={lessonLevel(current)} />
          <span>⏱ ~{current.minutes} min read</span>
          <span>·</span>
          <Link
            href={`/tracks/${track.slug}`}
            className="text-cyan-400/90 hover:text-cyan-300"
          >
            {track.title} overview ({total} lessons)
          </Link>
        </div>

        {/* Horizontal module stepper — replaces the old right sidebar. */}
        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {mod.lessons.map((l, i) => {
            const active = l.slug === current.slug;
            return (
              <Link
                key={l.slug}
                href={`/tracks/${track.slug}/${l.slug}`}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                  active
                    ? "border-cyan-400/50 bg-cyan-500/10 text-white"
                    : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20 hover:bg-white/[0.05] hover:text-slate-200"
                }`}
              >
                <LessonCheck trackSlug={track.slug} lessonSlug={l.slug} />
                <span className="tabular-nums text-slate-600">{i + 1}.</span>
                <span className="max-w-[18ch] truncate sm:max-w-none">{l.title}</span>
                <LevelDot level={lessonLevel(l)} />
              </Link>
            );
          })}
        </div>
      </header>

      <hr className="my-6 border-white/10 lg:my-8" />

      {/* Two-column body: article + sticky practice pane. */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(22rem,30rem)] lg:gap-8 xl:gap-12">
        <article className="min-w-0">
          <LessonBody
            blocks={current.body}
            trackSlug={track.slug}
            lessonSlug={current.slug}
          />

          {current.recap && current.recap.length > 0 && (
            <LessonRecap items={current.recap} />
          )}

          <LessonNotes trackSlug={track.slug} lessonSlug={current.slug} />

          {/* Coming up */}
          <section className="mt-12 border-t border-white/10 pt-8">
            <h2 className="text-xl font-bold text-white">Coming up</h2>

            {upcoming.length > 0 ? (
              <>
                <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Rest of this module · {mod.title}
                </h3>
                <ol className="mt-3 space-y-2">
                  {upcoming.map((l, i) => (
                    <li key={l.slug}>
                      <Link
                        href={`/tracks/${track.slug}/${l.slug}`}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition hover:border-white/20 hover:bg-white/[0.05]"
                      >
                        <span className="w-5 shrink-0 text-center text-sm font-medium text-slate-600">
                          {lessonIndex + 2 + i}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium text-slate-100">{l.title}</span>
                          <span className="block truncate text-sm text-slate-500">{l.summary}</span>
                        </span>
                        <LevelTag level={lessonLevel(l)} size="sm" />
                        <span className="hidden shrink-0 text-xs text-slate-600 sm:block">
                          {l.minutes} min
                        </span>
                        <span className="shrink-0 text-slate-600">→</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </>
            ) : laterModules.length > 0 ? (
              <p className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-100">
                🎉 That was the last lesson of <strong>{mod.title}</strong>. Up next, the rest
                of {track.title}:
              </p>
            ) : null}

            {laterModules.length > 0 && (
              <>
                <h3 className="mt-8 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Then in {track.title}
                </h3>
                <div className="mt-3 space-y-5">
                  {laterModules.map((m) => (
                    <div key={m.slug} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h4 className="font-semibold text-slate-100">{m.title}</h4>
                        <LevelTag level={moduleLevel(m)} size="sm" />
                        <span className="text-xs text-slate-600">{m.lessons.length} lessons</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{m.summary}</p>
                      <ol className="mt-3 space-y-1">
                        {m.lessons.map((l) => (
                          <li key={l.slug}>
                            <Link
                              href={`/tracks/${track.slug}/${l.slug}`}
                              className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
                            >
                              <LevelDot level={lessonLevel(l)} />
                              <span className="flex-1 truncate">{l.title}</span>
                              <span className="shrink-0 text-xs text-slate-600">{l.minutes} min</span>
                            </Link>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </>
            )}

            {upcoming.length === 0 && laterModules.length === 0 && (
              <p className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-100">
                🏁 You&apos;ve reached the end of the {track.title} track. Time to build
                something with it.
              </p>
            )}

            <p className="mt-5 text-sm">
              <Link href={`/tracks/${track.slug}`} className="text-cyan-400 hover:text-cyan-300">
                See the full {track.title} track →
              </Link>
            </p>
          </section>

          {/* Complete + prev/next */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <p className="text-sm text-slate-400">Done with this lesson?</p>
            <div className="mt-3">
              <CompleteLessonButton trackSlug={track.slug} lessonSlug={current.slug} />
            </div>
          </div>

          <nav className="mt-6 flex flex-col gap-3 sm:flex-row">
            {prev ? (
              <Link
                href={`/tracks/${track.slug}/${prev.slug}`}
                className="flex flex-1 flex-col rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                <span className="text-xs text-slate-500">← Previous</span>
                <span className="font-medium text-slate-200">{prev.title}</span>
              </Link>
            ) : (
              <Link
                href={`/tracks/${track.slug}`}
                className="flex flex-1 flex-col rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition hover:border-white/20 hover:bg-white/[0.05]"
              >
                <span className="text-xs text-slate-500">← Back to</span>
                <span className="font-medium text-slate-200">{track.title} overview</span>
              </Link>
            )}
            {next ? (
              <Link
                href={`/tracks/${track.slug}/${next.slug}`}
                className={`flex flex-1 flex-col rounded-xl border px-4 py-3 text-right transition ${
                  crossingModule
                    ? "border-cyan-500/30 bg-cyan-500/[0.05] hover:bg-cyan-500/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                <span className={`text-xs ${crossingModule ? "text-cyan-300" : "text-slate-500"}`}>
                  {crossingModule
                    ? `Next module: ${nextModule?.title} →`
                    : "Next →"}
                </span>
                <span className="font-medium text-slate-200">{next.title}</span>
              </Link>
            ) : (
              <Link
                href={`/tracks/${track.slug}`}
                className="flex flex-1 flex-col rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-right transition hover:bg-emerald-500/10"
              >
                <span className="text-xs text-emerald-400/80">You finished the {track.title} track 🎉</span>
                <span className="font-medium text-emerald-200">Back to the track overview →</span>
              </Link>
            )}
          </nav>
        </article>

        {/* Practice pane — sticky on lg+, stacks below on smaller screens. */}
        <aside
          // The key forces a fresh PracticePane (with fresh starter state)
          // whenever the user navigates between lessons.
          key={`${track.slug}/${current.slug}`}
          className="mt-10 h-[34rem] lg:mt-0 lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)]"
        >
          <PracticePane starter={practice} />
        </aside>
      </div>
    </div>
  );
}
