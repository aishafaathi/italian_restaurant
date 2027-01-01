"use client";

import { ErrorFallback } from "../components/ErrorFallback";

export default function ReservationError({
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
      title="We couldn't open the reservation book."
      description="Please try again to reserve your table at Casa Italia."
    />
  );
}
