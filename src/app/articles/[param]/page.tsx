import type { Metadata } from "next";
import { getArticle, getArticleSlugs } from "@/lib/data";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { formatDate, prettyCategory } from "@/lib/format";
import { ContentBlocks } from "@/components/content-blocks";
import { ArticleBody } from "@/components/article-body";
import { TrendingArticles } from "@/components/trending-articles";

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((param) => ({ param }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { param } = await params;
  const article = await getArticle(param);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      siteName: "Vercel Daily",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
      publishedTime: article.publishedAt,
      authors: [article.author.name],
    },
  };
}

type Props = { params: Promise<{ param: string }> };

function Bar({ className }: { className: string }) {
  return <div className={`animate-pulse rounded bg-gray-200 ${className}`} />;
}

export function ArticleSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10" aria-busy="true" aria-label="Loading article">
      <Bar className="h-4 w-24" />                      {/* category */}
      <Bar className="mt-4 h-9 w-full" />               {/* title, line 1 */}
      <Bar className="mt-2 h-9 w-2/3" />                {/* title, line 2 */}
      <Bar className="mt-4 h-4 w-48" />                 {/* author and date */}
      <div className="my-8 aspect-video animate-pulse rounded-xl bg-gray-200" /> {/* image */}
      <div className="space-y-3">
        <Bar className="h-4 w-full" />
        <Bar className="h-4 w-full" />
        <Bar className="h-4 w-11/12" />
        <Bar className="h-4 w-full" />
        <Bar className="h-4 w-3/4" />
      </div>
    </div>
  );
}

export default function ArticlePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl animate-pulse px-4 py-10"><ArticleSkeleton /></div>}>
      <ArticleView params={params} />
    </Suspense>
  );
}

async function ArticleView({ params }: Props) {
  const { param } = await params;
  const article = await getArticle(param);
  if (!article) notFound();

  return (
    <>
    <article className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-medium uppercase tracking-wide text-gray-500">{prettyCategory(article.category)}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight">{article.title}</h1>
      <p className="mt-3 text-gray-600">
        By {article.author.name} · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </p>
      <div className="relative my-8 aspect-video overflow-hidden rounded-xl">
        <Image src={article.image} alt={article.title} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
      </div>
      <Suspense fallback={<div className="h-40 animate-pulse rounded bg-gray-100" />}>
        <ArticleBody article={article} />
    </Suspense>
    </article>
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <Suspense fallback={<div className="mt-16 h-48 animate-pulse bg-gray-100" />}>
        <TrendingArticles excludeId={article.id} />
      </Suspense>
    </div>
    </>
  );
}