import Link from "next/link";
import { tracks } from "@/lib/curriculum";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-linear-to-br from-cyan-400 to-violet-500 text-sm">
              {"</>"}
            </span>
            Learn<span className="-ml-1 text-cyan-400">FullStack</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-slate-400">
            A free, structured roadmap from your first HTML tag to shipping a
            full-stack app. Built with Next.js — and meant to be read, tinkered
            with, and extended.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Tracks
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {tracks.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/tracks/${t.slug}`}
                  className="text-slate-400 transition hover:text-cyan-300"
                >
                  {t.emoji} {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Explore
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/tracks" className="text-slate-400 transition hover:text-cyan-300">
                All tracks
              </Link>
            </li>
            <li>
              <Link href="/roadmap" className="text-slate-400 transition hover:text-cyan-300">
                Full-stack roadmap
              </Link>
            </li>
            <li>
              <a
                href="https://developer.mozilla.org"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 transition hover:text-cyan-300"
              >
                MDN Web Docs ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-slate-600">
        Made for learning. Progress is stored locally in your browser.
      </div>
    </footer>
  );
}
