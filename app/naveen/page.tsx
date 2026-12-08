import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Naveen | Quick Steel",
  description: "Welcome to Naveen's page.",
};

export default function NaveenPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-2xl flex-col gap-8 rounded-2xl border border-black/[.08] bg-white p-10 shadow-sm dark:border-white/[.145] dark:bg-zinc-950">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 font-mono text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            /naveen
          </span>
          <Link
            href="/"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            &larr; Back to Home
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Naveen
          </h1>
          <p className="text-lg leading-7 text-zinc-600 dark:text-zinc-400">
            Welcome to the Naveen page in Quick Steel. This route is rendered
            with the Next.js App Router at{" "}
            <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
              app/naveen/page.tsx
            </code>
            .
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-black/[.06] bg-zinc-50 p-5 dark:border-white/[.08] dark:bg-zinc-900/60">
            <h2 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Route
            </h2>
            <p className="mt-1 font-mono text-sm text-zinc-600 dark:text-zinc-400">
              /naveen
            </p>
          </div>
          <div className="rounded-xl border border-black/[.06] bg-zinc-50 p-5 dark:border-white/[.08] dark:bg-zinc-900/60">
            <h2 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
              Status
            </h2>
            <p className="mt-1 text-sm text-emerald-600 dark:text-emerald-400">
              Active &amp; Ready
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
