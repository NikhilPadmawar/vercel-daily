import { subscribe, unsubscribe } from "@/app/actions";
import { isSubscribed } from "@/lib/subscription";
import { SubmitButton } from "./submit-button";

export async function SubscriptionControl() {
  if (await isSubscribed()) {
    return (
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">Subscribed</span>
        <form action={unsubscribe}><SubmitButton className="text-sm underline">Unsubscribe</SubmitButton></form>
      </div>
    );
  }
  return (
    <form action={subscribe}>
      <SubmitButton className="rounded bg-black px-4 py-2 text-sm text-white">Subscribe</SubmitButton>
    </form>
  );
}