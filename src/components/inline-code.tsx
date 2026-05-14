// Renders `code spans` (backtick-wrapped text) inline within prose.
// Shared by the lesson body and the interactive blocks.
export function InlineCode({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? (
          <code
            key={i}
            className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.85em] text-cyan-200"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}
