# Pre-Commit Review Checklist

1. Run `npm run lint` and verify **0 errors**.
2. Run `npm run build` when changing config, routes, or Server/Client boundaries.
3. Check `git status` and `git diff` to ensure no stray debug logs, unused files, or unintended edits.
4. Confirm focus rings, dark mode contrast, and mobile layout at 360px / 768px / 1280px for UI changes.
5. Write a concise, descriptive commit message and push to `origin main`.
