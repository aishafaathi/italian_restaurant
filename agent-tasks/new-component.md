# New Component Checklist

1. Create `app/components/<ComponentName>.tsx` using PascalCase.
2. Type all props explicitly with TypeScript `interface`.
3. Use semantic Tailwind `@theme` color tokens (`light-*` / `dark-*`) instead of hardcoded hex values.
4. Keep interactive controls accessible: visible `:focus` ring, `aria-label` on icon-only buttons, `min-w-[44px] min-h-[44px]` tap target on mobile.
5. Respect `prefers-reduced-motion: reduce` for any custom animation.
6. Reuse existing primitives (`Toast`, `ErrorFallback`, `ThemeToggle`, `ScrollReveal`) when applicable.
