import { Suspense } from "react";
import { getCategories, getRecentArticles, searchArticles } from "@/lib/data";
import { ArticleCard } from "@/components/article-card";
import { SearchForm } from "@/components/search-form";
import { Metadata } from "next";

type Props = { searchParams: Promise<{ q?: string | string[]; category?: string | string[] }> };

export const metadata: Metadata = {
  title: "Search",
  description: "Search Vercel Daily articles by keyword and category.",
  openGraph: {
    type: "website",
    siteName: "Vercel Daily",
    title: "Search | Vercel Daily",
    description: "Search Vercel Daily articles by keyword and category.",
  },
};

export default function SearchPage({ searchParams }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Search</h1>
      <Suspense fallback={<p className="mt-8 text-gray-500">Loading...</p>}>
        <SearchContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: 6 }).map((_, i) => <div key={i} className="aspect-video animate-pulse rounded-lg bg-gray-200" />)}
    </div>
  );
}

async function SearchContent({ searchParams }: Props) {
  const sp = await searchParams;
  const categories = await getCategories();

  // Never trust the URL: accept only a string, and only a known category.
  const q = typeof sp.q === "string" ? sp.q.trim() || undefined : undefined;
  const category = typeof sp.category === "string" && categories.some((c) => c.slug === sp.category)
    ? sp.category : undefined;

  return (
  <>
    <SearchForm categories={categories} />
    <Suspense key={`${q ?? ""}|${category ?? ""}`} fallback={<ResultsSkeleton />}>
      <Results q={q} category={category} />
    </Suspense>
  </>
);
}

async function Results({ q, category }: { q?: string; category?: string }) {
  const isDefault = !q && !category;
  const articles = isDefault ? await getRecentArticles() : await searchArticles({ q, category, limit: 5 });

  if (articles.length === 0) {
    return <p role="status" className="mt-8 text-gray-600">No articles matched your search. Try different words or another category.</p>;
  }
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-lg font-semibold">{isDefault ? "Recent articles" : `Results (${articles.length})`}</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
      </div>
    </section>
  );
}