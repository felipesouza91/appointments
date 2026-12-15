"use client";

import { ArrowRight, RefreshCw } from "lucide-react";
import Link from "next/link";

type ErrorPageProps = {
  kind: "not-found" | "server-error";
  onRetry?: () => void;
};

export function ErrorPage({ kind, onRetry }: ErrorPageProps) {
  const isNotFound = kind === "not-found";
  const code = isNotFound ? "404" : "500";

  return (
    <main className="sw-error-main" aria-labelledby="sw-error-title">
      <section className="sw-error-content">
        <p className="sw-error-code" aria-label={`Error ${code}`}>
          {code}
        </p>
        <p className="sw-error-eyebrow">
          {isNotFound ? "Page not found" : "Unexpected error"}
        </p>
        <h1 id="sw-error-title">
          {isNotFound ? "This page has wandered off." : "We hit a small snag."}
        </h1>
        <p className="sw-error-description">
          {isNotFound
            ? "The page you’re looking for may have moved, or the link may be out of date."
            : "Something unexpected happened while loading this page. Please try again, or head back to Slotwise."}
        </p>
        <div className="sw-error-actions">
          {onRetry ? (
            <button className="sw-button" type="button" onClick={onRetry}>
              Try again <RefreshCw size={16} aria-hidden="true" />
            </button>
          ) : (
            <Link className="sw-button" href="/">
              Back to home <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
