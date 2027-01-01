import Link from "next/link";
import { getBreakingNews } from "@/lib/data";

export async function BreakingBanner() {
  const news = await getBreakingNews();
  return (
    <Link href={`/articles/${news.articleId}`} className="block bg-black px-4 py-2 text-center text-sm text-white">
      {news.urgent && <span className="mr-2 rounded bg-red-600 px-2 py-0.5 text-xs font-bold">BREAKING</span>}
      {news.headline}
    </Link>
  );
}

export const BannerSkeleton = () => <div className="h-9 animate-pulse bg-gray-800" />;