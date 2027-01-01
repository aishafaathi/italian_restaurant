"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
  durationMs?: number;
}

export function Toast({ message, onDismiss, durationMs = 4000 }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onDismiss, durationMs);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss, durationMs]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-espresso-deep text-cream-ivory dark:bg-cream-ivory dark:text-espresso-deep px-5 py-3.5 border border-gold-rose/50 shadow-lg animate-entrance"
    >
      <span aria-hidden="true" className="text-gold-rose font-bold">
        ✓
      </span>
      <span className="font-body text-body-md">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-2 text-xs uppercase tracking-wider opacity-75 hover:opacity-100 cursor-pointer"
      >
        ✕
      </button>
    </div>
  );
}
