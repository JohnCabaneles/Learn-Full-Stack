"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/components/progress";
import { tracks, lessonCount } from "@/lib/curriculum";

const NAV = [
  { href: "/tracks", label: "Tracks" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/review", label: "Review" },
  { href: "/glossary", label: "Glossary" },
  { href: "/progress", label: "Progress" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { completed, hydrated } = useProgress();

  const totalLessons = tracks.reduce((n, t) => n + lessonCount(t), 0);
  const done = completed.size;
  const pct = totalLessons ? Math.round((done / totalLessons) * 100) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2 font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-linear-to-br from-cyan-400 to-violet-500 text-sm shadow-lg shadow-cyan-500/20">
            {"</>"}
          </span>
          <span className="text-slate-100 group-hover:text-white">
            Learn<span className="text-cyan-400">FullStack</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          {NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-1.5 transition ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-3 sm:flex">
          {hydrated && done > 0 && (
            <Link
              href="/progress"
              className="flex items-center gap-2 text-xs text-slate-400 transition hover:text-slate-200"
              title="View your progress"
            >
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-500 transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="tabular-nums">
                {done}/{totalLessons}
              </span>
            </Link>
          )}
          <Link
            href="/tracks"
            className="rounded-md bg-white px-3 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-cyan-100"
          >
            Start learning
          </Link>
        </div>
      </div>
    </header>
  );
}
