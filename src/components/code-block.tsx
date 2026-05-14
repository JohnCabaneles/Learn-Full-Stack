"use client";

import { useState } from "react";

export function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard may be unavailable (e.g. http) — fail quietly */
    }
  }

  return (
    <div className="code-block group relative">
      <div className="flex items-center justify-between border-b border-white/5 px-3.5 py-1.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
          {lang}
        </span>
        <button
          type="button"
          onClick={copy}
          className={`rounded px-2 py-0.5 text-[11px] font-medium transition ${
            copied
              ? "text-emerald-300"
              : "text-slate-500 opacity-0 hover:text-slate-200 focus-visible:opacity-100 group-hover:opacity-100"
          }`}
          aria-label="Copy code to clipboard"
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
