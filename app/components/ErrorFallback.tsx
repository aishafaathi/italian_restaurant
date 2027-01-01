"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ErrorFallbackProps {
  error: Error & { digest?: string };
  reset: () => void;
  title?: string;
  description?: string;
}

export function ErrorFallback({
  error,
  reset,
  title = "Something went wrong at our table.",
  description = "We couldn't load this page right now. Please try again, or head back to our dining room.",
}: ErrorFallbackProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-[65vh] max-w-2xl mx-auto px-6 py-24 flex flex-col items-center justify-center text-center">
      <p className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary mb-4">
        OOPS · UNEXPECTED ERROR
      </p>
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
        {title}
      </h1>
      <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant mb-10 max-w-md">
        {description}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary rounded-none px-7 py-3.5 font-label text-label-md transition-colors duration-button-hover hover:bg-light-primary-hover active:bg-[#4F251E] dark:hover:bg-dark-primary-hover dark:active:bg-[#E2C2A8] focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/dining"
          className="px-7 py-3.5 border border-light-outline/30 dark:border-dark-outline/30 font-label text-label-md text-light-on-surface dark:text-dark-on-surface transition-colors duration-button-hover hover:border-light-primary hover:text-light-primary dark:hover:border-dark-primary dark:hover:text-dark-primary focus:outline-2 focus:outline-offset-3 focus:outline-light-primary dark:focus:outline-dark-secondary"
        >
          Back to Dining ↗
        </Link>
      </div>
    </main>
  );
}
