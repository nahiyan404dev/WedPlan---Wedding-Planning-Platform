<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# WedPlan

Wedding-planning app on a Next.js 16 App Router scaffold (React 19, TypeScript, Tailwind CSS v4, shadcn `base-nova` + `@base-ui/react`). The marketing banner (`Navbar` + `Hero` arch gallery) is implemented in `src/app/page.tsx`, and the sign-in page lives at `src/app/(auth)/login/page.tsx`. There is no backend, auth wiring, or API route yet.

## Commands

Use npm (`package-lock.json` is committed).

- `npm run dev` — dev server at http://localhost:3000 (Turbopack).
- `npm run build` — production build.
- `npm run lint` — ESLint flat config (`eslint.config.mjs`).
- `npx tsc --noEmit` — typecheck. There is no `typecheck` or test script and no test suite.

## Project conventions and gotchas

- App Router pages/layouts live in `src/app`; reusable components in `src/components`. Use the `@/*` import alias, which maps to `src/*`.
- `(auth)` is a route group: it groups auth screens (e.g. `/login`) without adding a URL segment and has no shared layout—each page renders its own chrome. `Navbar` is rendered per page in `src/app/page.tsx`, not in the root layout.
- `LayoutProps`, `PageProps`, and `RouteContext` are generated global types—do not import them. Regenerate route types with `npx next typegen` after route changes.
- Theme colors are CSS variables in `src/app/globals.css`, exposed as Tailwind colors via `@theme inline` (`bg-blush`, `text-ink`, `border-line`, `bg-cream`, ...). Dark mode is a `.dark` class on `<html>` persisted under the localStorage key `wedplan-theme` by the inline script in `src/app/layout.tsx` and toggled by `ThemeToggle`. Prefer tokens over raw hex; only the blush page frame/card (`#f2d9da` / `#fffdfb`) are hard-coded to mirror `Hero.tsx`.
- Reuse the line-art florals exported from `src/components/HeroDecor.tsx` (`Bloom`, `Daisy`, `Rings`, `Bouquet`, `Envelope`, `Cake`, `Doves`) for decorative sections.
- shadcn `base-nova` components in `src/components/ui` are built on `@base-ui/react`. `cn` is re-exported from the `cn` package in `src/lib/utils.ts`—import it from there rather than adding clsx/tailwind-merge.
- On `next/image`, Next.js 16 deprecated `priority`; use `preload` or `loading="eager"` plus `fetchPriority="high"` for above-the-fold images.
- Tailwind v4 is wired through a custom Turbopack loader in `next.config.ts` (`turbopack.rules` for `*.css`), not PostCSS—there is no `postcss.config`. Keep `@import "tailwindcss"` and the `@theme inline` block in `src/app/globals.css`; adjust the loader in `next.config.ts` if Tailwind setup changes.
- React Compiler is enabled (`reactCompiler: true`). Do not add manual `useMemo`/`useCallback` for performance, and keep components/hooks compliant with the Rules of React.
- Environment files are gitignored (`.env*`); none are committed, so local secrets must be created per-machine.
- This Next.js version diverges from older releases: consult `node_modules/next/dist/docs/` before using framework APIs. The auto-generated blocks above are maintained by `next dev`; keep them and commit `AGENTS.md` with your changes.
