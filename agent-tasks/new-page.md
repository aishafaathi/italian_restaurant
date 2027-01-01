# New Page Checklist

1. Create `app/<route>/page.tsx` (Server Component by default; add `"use client"` only if it uses state/events).
2. Add `app/<route>/loading.tsx` matching the page layout using `animate-pulse` and theme surface tokens.
3. Add `app/<route>/error.tsx` reusing `ErrorFallback` from `app/components/ErrorFallback.tsx`.
4. Include `<Navbar variant="subpage" />` and `<Footer />`.
5. Use `next/image` with `sizes`, descriptive `alt` text, and `priority` only on the hero image.
6. Verify light (`GIORNO`) and dark (`NOTTE`) modes, focus rings, and responsive layout at 360px / 768px / 1280px.
7. Export `metadata` (`title`, `description`) on Server Component pages.
