export type InlineToken =
  | { kind: "text"; text: string }
  | { kind: "code"; text: string }
  | { kind: "bold"; children: InlineToken[] }
  | { kind: "link"; href: string; children: InlineToken[] };

// Leftmost match wins. Alternatives:
//   [label](http(s)://url)   `code`   **bold**
const PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|`([^`]+)`|\*\*(.+?)\*\*/g;

export function parseInline(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let last = 0;
  for (const m of input.matchAll(PATTERN)) {
    const start = m.index ?? 0;
    if (start > last) tokens.push({ kind: "text", text: input.slice(last, start) });
    if (m[1] !== undefined) {
      tokens.push({ kind: "link", href: m[2], children: parseInline(m[1]) });
    } else if (m[3] !== undefined) {
      tokens.push({ kind: "code", text: m[3] });
    } else {
      tokens.push({ kind: "bold", children: parseInline(m[4]) });
    }
    last = start + m[0].length;
  }
  if (last < input.length) tokens.push({ kind: "text", text: input.slice(last) });
  return tokens;
}