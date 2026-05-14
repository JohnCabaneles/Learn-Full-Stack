import Link from "next/link";
import type { Track } from "@/lib/curriculum";
import { lessonCount, getTrack } from "@/lib/curriculum";
import { TrackProgress } from "@/components/progress-ui";

export function TrackCard({ track }: { track: Track }) {
  const lessons = lessonCount(track);
  const prereqs = track.prerequisites
    .map((slug) => getTrack(slug)?.title)
    .filter(Boolean) as string[];

  return (
    <Link
      href={`/tracks/${track.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20 hover:bg-white/[0.06]"
    >
      <div
        className={`absolute inset-x-0 -top-px h-px bg-linear-to-r ${track.gradient} opacity-60`}
      />
      <div className="flex items-start gap-3">
        <div
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-linear-to-br ${track.gradient} text-xl shadow-lg`}
        >
          {track.emoji}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-100 group-hover:text-white">
            {track.title}
          </h3>
          <p className="text-sm text-slate-400">{track.tagline}</p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-slate-400">{track.description}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
        <span className="rounded-full bg-white/5 px-2 py-0.5 text-slate-300">
          {track.level}
        </span>
        <span>{lessons} lessons</span>
        <span>·</span>
        <span>~{track.hours}h track</span>
        {prereqs.length > 0 && (
          <span className="text-slate-600">· needs: {prereqs.join(", ")}</span>
        )}
      </div>

      <div className="mt-4">
        <TrackProgress trackSlug={track.slug} total={lessons} />
      </div>

      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cyan-400 group-hover:gap-2">
        Open track <span aria-hidden>→</span>
      </span>
    </Link>
  );
}
