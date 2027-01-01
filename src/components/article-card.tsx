import Image from "next/image";
import Link from "next/link";
import { formatDate, prettyCategory } from "@/lib/format";
import type { Article } from "@/lib/types";

type Props = { article: Pick<Article, "slug" | "title" | "image" | "category" | "publishedAt"> };

export function ArticleCard({ article }: Props) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition group-hover:scale-105"
        />
      </div>
      <p className="mt-3 text-xs font-medium uppercase tracking-wide text-gray-500">
        {prettyCategory(article.category)}
      </p>
      <h3 className="mt-1 font-semibold group-hover:underline">{article.title}</h3>
      <time dateTime={article.publishedAt} className="text-sm text-gray-500">
        {formatDate(article.publishedAt)}
      </time>
    </Link>
  );
}