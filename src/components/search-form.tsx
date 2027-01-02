"use client";
import { useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { buildSearchQs } from "@/lib/search-url";

type Props = { categories: { slug: string; name: string }[] };

export function SearchForm({ categories }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "");

  function go(q: string, cat: string) {
    const qs = buildSearchQs(q, cat);
    if (qs === params.toString()) return; // nothing changed
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname));
  }

  return (
    <form
      role="search"
      method="get"
      action="/search"
      className="mt-6 flex flex-col gap-3 sm:flex-row"
      onSubmit={(e) => { e.preventDefault(); go(query, category); }}
    >
      <input
        type="search" name="q" value={query} placeholder="Search articles..."
        aria-label="Search articles" className="flex-1 rounded border px-3 py-2"
        onChange={(e) => setQuery(e.target.value)}
      />
      <select
        name="category" value={category} aria-label="Category" className="rounded border px-3 py-2"
        onChange={(e) => { setCategory(e.target.value); go(query, e.target.value); }}
      >
        <option value="">All categories</option>
        {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
      <button type="submit" className="rounded bg-black px-5 py-2 text-white">Search</button>
      {isPending && <span role="status" className="self-center text-sm text-gray-500">Searching...</span>}
    </form>
  );
}