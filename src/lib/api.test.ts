import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
import { apiFetch } from "./api";

beforeEach(() => {
  process.env.NEWS_API_URL = "https://api.test";
  process.env.NEWS_API_BYPASS_TOKEN = "secret";
});
afterEach(() => vi.unstubAllGlobals());

describe("apiFetch", () => {
  it("sends the bypass header and returns the data", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: true, data: { ok: 1 } })),
    );
    vi.stubGlobal("fetch", fetchMock);

    const { data } = await apiFetch<{ ok: number }>("/x");

    expect(data).toEqual({ ok: 1 });
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.test/x");
    expect(fetchMock.mock.calls[0][1].headers["x-vercel-protection-bypass"]).toBe("secret");
  });

  it("throws an ApiError for an error envelope", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({ success: false, error: { code: "NOT_FOUND", message: "nope" } }),
          { status: 404 },
        ),
      ),
    );
    await expect(apiFetch("/x")).rejects.toMatchObject({ status: 404, code: "NOT_FOUND" });
  });
});