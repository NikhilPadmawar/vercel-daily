import "server-only";

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}) {
  const res = await fetch(`${process.env.NEWS_API_URL}${path}`, {
    ...init,
    headers: {
      ...init.headers,
      "x-vercel-protection-bypass": process.env.NEWS_API_BYPASS_TOKEN!,
    },
  });
  const json = await res.json();
  if (!json.success) {
    throw new ApiError(res.status, json.error.code, json.error.message);
  }
  return { data: json.data as T, meta: json.meta, headers: res.headers };
}