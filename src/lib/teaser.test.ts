import { describe, expect, it } from "vitest";
import { getTeaser } from "./teaser";
import type { ContentBlock } from "./types";

const blocks: ContentBlock[] = [
  { type: "heading", level: 2, text: "Title" },
  { type: "paragraph", text: "First" },
  { type: "paragraph", text: "Second" },
];

describe("getTeaser", () => {
  it("returns the first paragraph, skipping headings", () => {
    expect(getTeaser(blocks, "excerpt")).toBe("First");
  });
  it("never returns later paragraphs", () => {
    expect(getTeaser(blocks, "excerpt")).not.toContain("Second");
  });
  it("falls back to the excerpt when there is no paragraph", () => {
    expect(getTeaser([], "excerpt")).toBe("excerpt");
  });
});