import type { Metadata } from "next";
import Link from "next/link";
import { ReviewClient } from "@/components/review-client";

export const metadata: Metadata = {
  title: "Review",
  description:
    "Spaced-repetition review — every quiz you've answered comes back at increasing intervals so it actually sticks.",
};

export default function ReviewPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-300">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">Review</span>
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-white">Daily review</h1>
      <p className="mt-2 max-w-prose text-slate-400">
        Every quiz you&apos;ve answered is scheduled here on a spaced-repetition curve — 5 min if
        you missed it, then 1 day, then 3, then growing. A 5-minute review beats an hour of
        fresh reading for retention. Everything lives in your browser; nothing leaves.
      </p>
      <ReviewClient />
    </div>
  );
}
