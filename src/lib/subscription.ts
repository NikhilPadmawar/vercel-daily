import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { apiFetch, ApiError } from "./api";
import type { Subscription } from "./types";

export const COOKIE = "sub_token";

// cache() dedupes within ONE request: the header and the article page can
// both call this and only one API request is made.
export const isSubscribed = cache(async () => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  try {
    const { data } = await apiFetch<Subscription>("/subscription", {
      headers: { "x-subscription-token": token },
      cache: "no-store",
    });
    return data.status === "active";
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return false; // expired token
    throw e;
  }
});