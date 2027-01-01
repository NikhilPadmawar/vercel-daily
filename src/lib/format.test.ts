import { describe, expect, it } from "vitest";
import { formatDate, prettyCategory } from "./format";

describe("formatDate", () => {
  it("formats an ISO date in UTC", () => {
    expect(formatDate("2025-09-25T00:00:00.000-05:00")).toBe("Sep 25, 2025");
  });
});

describe("prettyCategory", () => {
  it("turns a slug into words", () => {
    expect(prettyCategory("company-news")).toBe("company news");
  });
});