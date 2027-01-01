import { Suspense } from "react";
import type { Metadata } from "next";
import { BannerSkeleton, BreakingBanner } from "@/components/breaking-banner";
import { Hero } from "@/components/hero";
import { FeaturedArticles, FeaturedSkeleton } from "@/components/featured-articles";

export const metadata: Metadata = {
  title: { absolute: "Vercel Daily: news for web developers" },
  description: "Featured stories, product updates and engineering deep dives.",
  openGraph: {
    type: "website",
    siteName: "Vercel Daily",
    title: "Vercel Daily: news for web developers",
    description: "Featured stories, product updates and engineering deep dives.",
  },
};

export default function Home() {
  return (
    <>
      <Suspense fallback={<BannerSkeleton />}>
        <BreakingBanner />
      </Suspense>

      <Suspense fallback={<div className="mx-auto h-72 max-w-6xl animate-pulse bg-gray-100" />}>
        <Hero />
      </Suspense>

      <Suspense fallback={<FeaturedSkeleton />}>
        <FeaturedArticles />
      </Suspense>
    </>
  );
}