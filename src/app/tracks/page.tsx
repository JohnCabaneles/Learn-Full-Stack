import type { Metadata } from "next";
import Link from "next/link";
import { coreTracks, supportingTracks } from "@/lib/curriculum";
import { TrackCard } from "@/components/track-card";

export const metadata: Metadata = {
  title: "All tracks",
  description:
    "Browse every learning track: HTML & CSS, JavaScript, TypeScript, React, Node.js, Python, SQL — plus supporting skills: the command line & Git, Browser DevTools, APIs & HTTP, Authentication, Deployment, and Testing.",
};

export default function TracksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-300">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">Tracks</span>
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-white">Learning tracks</h1>
      <p className="mt-2 max-w-2xl text-slate-400">
        Seven language &amp; framework tracks covering the full stack, plus six supporting-skill
        tracks for everything around the code. Not sure where to begin? The{" "}
        <Link href="/roadmap" className="text-cyan-400 hover:text-cyan-300">
          full-stack roadmap
        </Link>{" "}
        puts them in order.
      </p>

      <h2 className="mt-10 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Languages &amp; frameworks
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coreTracks.map((track) => (
          <TrackCard key={track.slug} track={track} />
        ))}
      </div>

      <h2 className="mt-12 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Supporting skills
      </h2>
      <p className="mt-1 max-w-2xl text-sm text-slate-500">
        Cross-cutting skills you&apos;ll use across every track above — each one an intro module of
        interactive lessons.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {supportingTracks.map((track) => (
          <TrackCard key={track.slug} track={track} />
        ))}
      </div>
    </div>
  );
}
