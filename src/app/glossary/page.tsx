import type { Metadata } from "next";
import Link from "next/link";
import { glossary } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "Beginner-friendly definitions for the jargon you'll meet in the tracks — DOM, CORS, JWT, REST, and friends.",
};

export default function GlossaryPage() {
  const entries = [...glossary].sort((a, b) =>
    a.term.toLowerCase().localeCompare(b.term.toLowerCase()),
  );
  // Group by first letter for the alphabet jumplinks.
  const groups: Record<string, typeof entries> = {};
  for (const e of entries) {
    const letter = e.term[0].toUpperCase();
    (groups[letter] ??= []).push(e);
  }
  const letters = Object.keys(groups).sort();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-300">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">Glossary</span>
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-white">Glossary</h1>
      <p className="mt-2 max-w-prose text-slate-400">
        The jargon that trips beginners up — the same words explained again, plainly. Use{" "}
        <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-xs">⌘K</kbd>{" "}
        anywhere on the site to jump straight to a term.
      </p>

      <div className="mt-6 flex flex-wrap gap-1.5 text-xs">
        {letters.map((l) => (
          <a
            key={l}
            href={`#${l}`}
            className="rounded border border-white/10 px-2 py-1 text-slate-400 transition hover:border-white/20 hover:text-slate-200"
          >
            {l}
          </a>
        ))}
      </div>

      <div className="mt-10 space-y-10">
        {letters.map((letter) => (
          <section key={letter} id={letter} className="scroll-mt-20">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {letter}
            </h2>
            <dl className="mt-3 space-y-4">
              {groups[letter].map((e) => (
                <div key={e.term} id={slugify(e.term)} className="scroll-mt-20">
                  <dt className="font-semibold text-slate-100">{e.term}</dt>
                  <dd className="mt-1 text-[15px] leading-7 text-slate-300">
                    {e.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
