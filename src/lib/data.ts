import { cacheLife, cacheTag } from "next/cache";
import { apiFetch } from "./api";
import type { Article, BreakingNews, Category } from "./types";

export async function getFeaturedArticles() {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");
  const { data } = await apiFetch<Article[]>("/articles?featured=true");
  return data;
}

export async function getArticle(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("articles", `article-${slug}`);
  const { data } = await apiFetch<Article>(`/articles/${slug}`);
  return data;
}

export async function getCategories() {
  "use cache";
  cacheLife("days");
  const { data } = await apiFetch<Category[]>("/categories");
  return data;
}

// Dynamic: random on every request, never cached
export async function getBreakingNews() {
  const { data } = await apiFetch<BreakingNews>("/breaking-news", { cache: "no-store" });
  return data;
}

export async function getTrending(excludeId?: string) {
  const qs = excludeId ? `?exclude=${excludeId}` : "";
  const { data } = await apiFetch<Article[]>(`/articles/trending${qs}`, { cache: "no-store" });
  return data;
}

export async function searchArticles(opts: { q?: string; category?: string; limit?: number }) {
  const p = new URLSearchParams({ limit: String(opts.limit ?? 5) });
  if (opts.q) p.set("search", opts.q);
  if (opts.category) p.set("category", opts.category);
  const { data } = await apiFetch<Article[]>(`/articles?${p}`, { cache: "no-store" });
  return data;
}