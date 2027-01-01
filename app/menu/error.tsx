"use client";

import { ErrorFallback } from "../components/ErrorFallback";

export default function MenuError({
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
      title="We couldn't load our seasonal menu."
      description="Please try again to view our freshly prepared starters, pasta, pizza, desserts and drinks."
    />
  );
}
