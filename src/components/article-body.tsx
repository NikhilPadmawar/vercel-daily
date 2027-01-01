import { isSubscribed } from "@/lib/subscription";
import { getTeaser } from "@/lib/teaser";
import type { Article } from "@/lib/types";
import { ContentBlocks } from "./content-blocks";
import { InlineText } from "./inline-text";
import { SubscribeCta } from "./subscribe-cta";

export async function ArticleBody({ article }: { article: Article }) {
  if (await isSubscribed()) {
    return <ContentBlocks blocks={article.content} />;
  }

  return (
    <div>
      <p className="text-lg leading-relaxed">
        <InlineText text={getTeaser(article.content, article.excerpt)} />
      </p>
      <div className="mt-8">
        <SubscribeCta heading="Subscribe to keep reading" />
      </div>
    </div>
  );
}