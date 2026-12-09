import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Naveen | Quick Settle",
  description: "Welcome to Naveen's page.",
};

export default function NaveenPage() {
  return (
    <div className="internal-page">
      <main className="internal-panel">
        <div className="internal-top">
          <span className="internal-code">
            /naveen
          </span>
          <Link
            href="/"
            className="internal-link"
          >
            &larr; Back to Home
          </Link>
        </div>

        <div className="internal-intro">
          <h1 className="internal-title">
            Naveen
          </h1>
          <p className="internal-description">
            Welcome to the Naveen page in Quick Settle. This route is rendered
            with the Next.js App Router at{" "}
            <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
              app/naveen/page.tsx
            </code>
            .
          </p>
        </div>

        <div className="internal-details">
          <div className="internal-card">
            <h2 className="internal-label">
              Route
            </h2>
            <p className="internal-description">
              /naveen
            </p>
          </div>
          <div className="internal-card">
            <h2 className="internal-label">
              Status
            </h2>
            <p className="internal-status">
              Active &amp; Ready
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
