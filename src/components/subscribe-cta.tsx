import { subscribe } from "@/app/actions";
import { isSubscribed } from "@/lib/subscription";
import { SubmitButton } from "./submit-button";

export async function SubscribeCta({ heading = "Get every story in full" }: { heading?: string }) {
  if (await isSubscribed()) return null;
  return (
    <div className="rounded-xl border bg-gray-50 p-6 text-center">
      <h2 className="text-xl font-bold">{heading}</h2>
      <p className="mt-2 text-gray-600">Subscribe to Vercel Daily. It is free and takes one click.</p>
      <form action={subscribe} className="mt-4">
        <SubmitButton className="rounded bg-black px-6 py-3 text-white">Subscribe</SubmitButton>
      </form>
    </div>
  );
}