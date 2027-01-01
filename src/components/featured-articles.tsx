import { getFeaturedArticles } from "@/lib/data";
import { ArticleCard } from "./article-card";

export async function FeaturedArticles() {
  const articles = await getFeaturedArticles();
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="mb-6 text-2xl font-bold">Featured</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
      </div>
    </section>
  );
}

export function FeaturedSkeleton() {
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="aspect-video animate-pulse rounded-lg bg-gray-200" />
      ))}
    </div>
  );
}