import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-gray-600">That page or article does not exist.</p>
      <Link href="/" className="mt-6 inline-block underline">Back to the homepage</Link>
    </div>
  );
}