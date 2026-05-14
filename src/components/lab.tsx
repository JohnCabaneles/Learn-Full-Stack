"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { CodeEditor } from "@/components/code-editor";

type Tab = "html" | "css" | "js";
type Starter = { html?: string; css?: string; js?: string };

export function Lab({
  title,
  html,
  css,
  js,
  instructions,
}: {
  title?: string;
  html?: string;
  css?: string;
  js?: string;
  instructions?: string;
}) {
  // Tabs present (only those with starter content).
  const tabs = useMemo<Tab[]>(() => {
    const t: Tab[] = [];
    if (html !== undefined) t.push("html");
    if (css !== undefined) t.push("css");
    if (js !== undefined) t.push("js");
    return t;
  }, [html, css, js]);

  // Per-tab editable source. Initialized once from props — the only way a
  // user reaches a different lab is by navigating to another lesson, which
  // remounts this component.
  const [src, setSrc] = useState<Starter>(() => ({ html, css, js }));
  const [active, setActive] = useState<Tab>(() => tabs[0] ?? "html");

  // useDeferredValue lets React update the iframe when it has spare time —
  // typing stays responsive without a manual debounce.
  const deferredSrc = useDeferredValue(src);
  const srcDoc = useMemo(() => combine(deferredSrc), [deferredSrc]);

  function update(tab: Tab, value: string) {
    setSrc((prev) => ({ ...prev, [tab]: value }));
  }

  function reset() {
    setSrc({ html, css, js });
  }

  return (
    <div className="my-6 rounded-xl border border-white/10 bg-white/[0.03]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-white/5 px-4 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
          🧪 {title ?? "Try it"}
        </span>
        <span className="text-xs text-slate-500">Editable — runs in your browser.</span>
        <button
          type="button"
          onClick={reset}
          className="ml-auto rounded px-2 py-0.5 text-[11px] text-slate-400 transition hover:text-slate-200"
        >
          ↺ Reset
        </button>
      </div>

      {instructions && (
        <p className="border-b border-white/5 px-4 py-2.5 text-sm text-slate-400">
          {instructions}
        </p>
      )}

      <div className="grid lg:grid-cols-2">
        {/* Editor */}
        <div className="border-b border-white/5 lg:border-b-0 lg:border-r">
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
          <div className="h-72 overflow-auto bg-[#0b1120]">
            <CodeEditor
              value={src[active] ?? ""}
              onValueChange={(v) => update(active, v)}
              lang={active}
            />
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white">
          <iframe
            title={`${title ?? "Lab"} preview`}
            srcDoc={srcDoc}
            sandbox="allow-scripts"
            className="block h-72 w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------- */
/* Combine three source slots into a single self-contained HTML document. */
/* --------------------------------------------------------------------- */

function combine({ html, css, js }: Starter): string {
  const body = html ?? "";
  const styles = css ? `<style>${css}</style>` : "";
  // Wrap user JS in a try/catch + onerror so a broken script doesn't blank
  // the preview without explanation.
  const script = js
    ? `<script>
window.addEventListener("error", (e) => {
  const pre = document.createElement("pre");
  pre.style.cssText = "color:#b91c1c;background:#fef2f2;padding:.75rem 1rem;border-top:1px solid #fecaca;font:12px/1.5 ui-monospace,SF Mono,Menlo,monospace;white-space:pre-wrap;margin:0";
  pre.textContent = e.message;
  document.body.appendChild(pre);
});
try {
${js}
} catch (err) {
  const pre = document.createElement("pre");
  pre.style.cssText = "color:#b91c1c;background:#fef2f2;padding:.75rem 1rem;border-top:1px solid #fecaca;font:12px/1.5 ui-monospace,SF Mono,Menlo,monospace;white-space:pre-wrap;margin:0";
  pre.textContent = String(err && err.stack || err);
  document.body.appendChild(pre);
}
<\/script>`
    : "";
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${styles}</head>
<body>${body}${script}</body></html>`;
}
