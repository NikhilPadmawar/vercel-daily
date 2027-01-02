import { describe, expect, it } from "vitest";
import { buildSearchQs } from "./search-url";

describe("buildSearchQs", () => {
  it("returns an empty string when nothing is set", () => {
    expect(buildSearchQs("  ", "")).toBe("");
  });
  it("trims the query", () => {
    expect(buildSearchQs(" next ", "")).toBe("q=next");
  });
  it("includes the category", () => {
    expect(buildSearchQs("next", "engineering")).toBe("q=next&category=engineering");
  });
  it("allows a category without a query", () => {
    expect(buildSearchQs("", "customers")).toBe("category=customers");
  });
});