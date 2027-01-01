import { describe, expect, it } from "vitest";
import { parseInline } from "./inline";

describe("parseInline", () => {
  it("leaves plain text alone", () => {
    expect(parseInline("hello")).toEqual([{ kind: "text", text: "hello" }]);
  });

  it("parses a link between text", () => {
    expect(parseInline("See [docs](https://a.com/x) now")).toEqual([
      { kind: "text", text: "See " },
      { kind: "link", href: "https://a.com/x", children: [{ kind: "text", text: "docs" }] },
      { kind: "text", text: " now" },
    ]);
  });

  it("parses inline code", () => {
    expect(parseInline("Set `tenantId` first")).toEqual([
      { kind: "text", text: "Set " },
      { kind: "code", text: "tenantId" },
      { kind: "text", text: " first" },
    ]);
  });

  it("parses bold", () => {
    expect(parseInline("a **b** c")).toEqual([
      { kind: "text", text: "a " },
      { kind: "bold", children: [{ kind: "text", text: "b" }] },
      { kind: "text", text: " c" },
    ]);
  });

  it("handles bold with a trailing space, as seen in the real data", () => {
    expect(parseInline("**Load times **dropped")).toEqual([
      { kind: "bold", children: [{ kind: "text", text: "Load times " }] },
      { kind: "text", text: "dropped" },
    ]);
  });

  it("handles bold inside a link label", () => {
    expect(parseInline("[**Constructor.io**](https://c.io)")).toEqual([
      {
        kind: "link",
        href: "https://c.io",
        children: [{ kind: "bold", children: [{ kind: "text", text: "Constructor.io" }] }],
      },
    ]);
  });

  it("keeps asterisks inside code as code", () => {
    expect(parseInline("`**x**`")).toEqual([{ kind: "code", text: "**x**" }]);
  });

  it("does not turn non-http links into links", () => {
    const tokens = parseInline("[x](javascript:alert(1))");
    expect(tokens.some((t) => t.kind === "link")).toBe(false);
  });
});