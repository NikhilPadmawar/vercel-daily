import type { ContentBlock } from "./types";

export function getTeaser(content: ContentBlock[], excerpt: string) {
  const first = content.find((b) => b.type === "paragraph");
  return first && first.type === "paragraph" ? first.text : excerpt;
}