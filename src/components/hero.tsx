import Image from "next/image";
import Link from "next/link";
import { getFeaturedArticles } from "@/lib/data";
import { Suspense } from "react";
import { SubscribeCta } from "./subscribe-cta";

export async function Hero() {
  const [lead] = await getFeaturedArticles();
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          The news for people who build the web
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Product updates, engineering deep dives and community stories from Vercel.
        </p>
        <Suspense fallback={null}><SubscribeCta /></Suspense>
      </div>
      <Link href={`/articles/${lead.slug}`} className="relative block aspect-video overflow-hidden rounded-xl">
        <Image src={lead.image} alt={lead.title} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </Link>
    </section>
  );
}