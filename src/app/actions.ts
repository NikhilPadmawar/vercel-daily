"use server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { apiFetch, ApiError } from "@/lib/api";
import { COOKIE } from "@/lib/subscription";
import type { Subscription } from "@/lib/types";

export async function subscribe() {
  // 1. create an inactive subscription; the token comes back in a header
  const created = await apiFetch<Subscription>("/subscription/create", {
    method: "POST",
    cache: "no-store",
  });
  const token = created.headers.get("x-subscription-token") ?? created.data.token;

  // 2. activate it
  await apiFetch("/subscription", {
    method: "POST",
    headers: { "x-subscription-token": token },
    cache: "no-store",
  });

  // 3. remember it
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  revalidatePath("/", "layout");
}

export async function unsubscribe() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) {
    try {
      await apiFetch("/subscription", {
        method: "DELETE",
        headers: { "x-subscription-token": token },
        cache: "no-store",
      });
    } catch (e) {
      if (!(e instanceof ApiError && e.status === 404)) throw e; // already expired is fine
    }
  }
  jar.delete(COOKIE);
  revalidatePath("/", "layout");
}