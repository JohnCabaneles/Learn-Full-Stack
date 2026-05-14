import type { Metadata } from "next";
import Link from "next/link";
import { ProgressDashboard } from "@/components/progress-dashboard";

export const metadata: Metadata = {
  title: "Your progress",
  description:
    "Track how far you've come across every learning track — overall completion, per-track bars, and a quick way to pick up where you left off.",
};

export default function ProgressPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <nav className="text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-300">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-300">Progress</span>
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-white">Your progress</h1>
      <p className="mt-2 max-w-2xl text-slate-400">
        Everything you&apos;ve marked complete, in one place. It&apos;s stored in your browser —
        clear your site data and it&apos;s gone, so don&apos;t treat it as a permanent record.
      </p>
      <ProgressDashboard />
    </div>
  );
}
