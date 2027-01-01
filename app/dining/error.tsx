"use client";

import { ErrorFallback } from "../components/ErrorFallback";

export default function DiningError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorFallback
      error={error}
      reset={reset}
      title="We couldn't load the dining experience."
      description="Our kitchen hit a small snag preparing this page. Please try again in a moment."
    />
  );
}
