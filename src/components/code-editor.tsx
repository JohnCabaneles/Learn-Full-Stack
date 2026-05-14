"use client";

import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs";

// Pull in just the languages we need — the rest of Prism would bloat the bundle.
import "prismjs/components/prism-markup";
import "prismjs/components/prism-css";
import "prismjs/components/prism-javascript";

export type CodeLang = "html" | "css" | "js";

const grammars: Record<CodeLang, { grammar: unknown; name: string }> = {
  html: { grammar: languages.markup, name: "markup" },
  css: { grammar: languages.css, name: "css" },
  js: { grammar: languages.javascript, name: "javascript" },
};

/**
 * A small syntax-highlighted code editor. Built on react-simple-code-editor,
 * which is just a textarea with a Prism-highlighted <pre> overlaid in sync —
 * keeping native selection, undo, IME etc. without dragging in a full editor.
 *
 * The editor fills its container; pass a sized parent.
 */
export function CodeEditor({
  value,
  onValueChange,
  lang,
  ariaLabel,
}: {
  value: string;
  onValueChange: (v: string) => void;
  lang: CodeLang;
  ariaLabel?: string;
}) {
  const g = grammars[lang];
  return (
    <Editor
      value={value}
      onValueChange={onValueChange}
      highlight={(code) => highlight(code, g.grammar as Prism.Grammar, g.name)}
      padding={12}
      tabSize={2}
      insertSpaces
      textareaClassName="code-editor-textarea"
      preClassName="code-editor-pre"
      textareaId="code-editor-input"
      // The library renders an outer div; this sets the editor look and lets
      // it fill the available height when the parent is flex-1.
      style={{
        fontFamily:
          "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
        fontSize: 12.5,
        lineHeight: 1.65,
        background: "#0b1120",
        color: "#cbd5e1",
        minHeight: "100%",
      }}
      aria-label={ariaLabel ?? `${lang} source`}
    />
  );
}
