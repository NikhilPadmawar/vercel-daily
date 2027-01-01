import type { ReactNode } from "react";
import { parseInline, type InlineToken } from "@/lib/inline";

// Tokens can contain tokens (bold inside a link), so this calls itself.
function render(tokens: InlineToken[]): ReactNode {
  return tokens.map((t, i) => {
    switch (t.kind) {
      case "link":
        return (
          <a key={i} href={t.href} target="_blank" rel="noopener noreferrer" className="underline">
            {render(t.children)}
          </a>
        );
      case "bold":
        return <strong key={i}>{render(t.children)}</strong>;
      case "code":
        return <code key={i} className="rounded bg-gray-100 px-1 py-0.5 text-[0.9em]">{t.text}</code>;
      case "text":
        return <span key={i}>{t.text}</span>;
    }
  });
}

export function InlineText({ text }: { text: string }) {
  return <>{render(parseInline(text))}</>;
}