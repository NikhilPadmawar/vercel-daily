import { getTrending } from "@/lib/data";
import { ArticleCard } from "./article-card";

export async function TrendingArticles({ excludeId }: { excludeId: string }) {
  const articles = (await getTrending(excludeId)).slice(0, 4);
  return (
    <section className="mt-16 border-t pt-8">
      <h2 className="mb-6 text-2xl font-bold">Trending</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
      </div>
    </section>
  );
}