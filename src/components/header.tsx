import Link from "next/link";
import { Suspense } from "react";
import { SubscriptionControl } from "./subscription-control";

export function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold">Vercel Daily</Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/search">Search</Link>
          <Suspense fallback={<div className="h-8 w-24 animate-pulse rounded bg-gray-200" />}><SubscriptionControl /></Suspense>
        </nav>
      </div>
    </header>
  );
}