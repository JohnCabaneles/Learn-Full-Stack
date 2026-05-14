"use client";

import { useDeferredValue, useMemo, useRef, useState } from "react";

type Tab = "html" | "css" | "js";
type Starter = { html?: string; css?: string; js?: string; hint?: string };

/**
 * Sticky right-side coding-practice pane. Editable HTML/CSS/JS with a live,
 * sandboxed iframe preview. Shares the same in-browser sandbox idea as the
 * inline `Lab` block but is meant to live alongside the lesson the whole way
 * through.
 */
export function PracticePane({ starter }: { starter: Starter }) {
  // Tabs present (only those with starter content).
  const tabs = useMemo<Tab[]>(() => {
    const t: Tab[] = [];
    if (starter.html !== undefined) t.push("html");
    if (starter.css !== undefined) t.push("css");
    if (starter.js !== undefined) t.push("js");
    return t.length ? t : ["html"];
  }, [starter.html, starter.css, starter.js]);

  // Per-tab editable source. Initialized once from props; navigating to a
  // different lesson remounts this component (page-level key).
  const [src, setSrc] = useState<Starter>(() => ({
    html: starter.html,
    css: starter.css,
    js: starter.js,
  }));
  const [active, setActive] = useState<Tab>(() => tabs[0] ?? "html");

  const deferredSrc = useDeferredValue(src);
  const srcDoc = useMemo(() => combine(deferredSrc), [deferredSrc]);

  const taRef = useRef<HTMLTextAreaElement>(null);

  function update(tab: Tab, value: string) {
    setSrc((prev) => ({ ...prev, [tab]: value }));
  }

  function reset() {
    setSrc({ html: starter.html, css: starter.css, js: starter.js });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const ta = e.currentTarget;
    const { selectionStart: s, selectionEnd: end, value } = ta;
    const insert = "  ";
    update(active, value.slice(0, s) + insert + value.slice(end));
    requestAnimationFrame(() => {
      ta.selectionStart = ta.selectionEnd = s + insert.length;
    });
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
          🧪 Practice
        </span>
        <span className="hidden text-[11px] text-slate-500 sm:inline">
          Runs in your browser
        </span>
        <button
          type="button"
          onClick={reset}
          className="ml-auto rounded px-2 py-0.5 text-[11px] text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
          title="Reset to the starter code"
        >
          ↺ Reset
        </button>
      </div>

      {starter.hint && (
        <p className="border-b border-white/10 bg-amber-500/[0.04] px-3 py-2 text-[11px] text-amber-200/90">
          {starter.hint}
        </p>
      )}

      {/* Editor */}
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex border-b border-white/5 bg-slate-950/40">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActive(t)}
              className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition ${
                active === t
                  ? "border-b-2 border-emerald-400 text-emerald-300"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <textarea
          ref={taRef}
          value={src[active] ?? ""}
          onChange={(e) => update(active, e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          wrap="off"
          aria-label={`${active} source`}
          className="block min-h-[8rem] w-full flex-1 resize-none overflow-auto bg-[#0b1120] px-3 py-2 font-mono text-[12.5px] leading-relaxed text-slate-200 outline-none focus:bg-[#0a0f1d]"
        />
      </div>

      {/* Preview */}
      <div className="min-h-0 flex-1 border-t border-white/10 bg-white">
        <iframe
          title="Practice preview"
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          className="block h-full w-full border-0"
        />
      </div>
    </div>
  );
}

function combine({ html, css, js }: Starter): string {
  const body = html ?? "";
  const styles = css ? `<style>${css}</style>` : "";
  const script = js
    ? `<script>
window.addEventListener("error", (e) => {
  const pre = document.createElement("pre");
  pre.style.cssText = "color:#b91c1c;background:#fef2f2;padding:.5rem .75rem;border-top:1px solid #fecaca;font:11px/1.5 ui-monospace,monospace;white-space:pre-wrap;margin:0";
  pre.textContent = e.message;
  document.body.appendChild(pre);
});
try {
${js}
} catch (err) {
  const pre = document.createElement("pre");
  pre.style.cssText = "color:#b91c1c;background:#fef2f2;padding:.5rem .75rem;border-top:1px solid #fecaca;font:11px/1.5 ui-monospace,monospace;white-space:pre-wrap;margin:0";
  pre.textContent = String(err && err.stack || err);
  document.body.appendChild(pre);
}
<\/script>`
    : "";
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${styles}</head>
<body>${body}${script}</body></html>`;
}
