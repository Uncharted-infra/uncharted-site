# AGENTS.md — uncharted-site (platform landing)

**uncharted.sh** — the public-facing site for Uncharted. Copy is **geo-agnostic** — any sweets shop can sign up; do not reintroduce city/neighborhood references to the site copy.

Stack: Next.js 16 (App Router) + React 19 + Tailwind v4 + TypeScript strict + **shadcn (base-nova, Base UI primitives)**. pnpm. Dev on **:3000**.

## Product intent

Uncharted is a **platform for independent sweets-shop owners** — not a physical store and (for now) not a consumer ordering marketplace. The site's job is owner acquisition:

- `/` — landing. Owner-first pitch: hero + product-mock dashboard preview, flavor-trend marquee, how-it-works, network insights, CTA.
- `/product` — module tour (Overview, Orders, Inventory, Flavor Lab) built from the demo cards + how-it-works steps.
- `/use-cases` — by shop type (tabs with a "day at the counter" timeline) and by job (cards linking into `/product`).
- `/pricing` — free-while-building plan, early shop promise, roadmap, pricing FAQ.
- Nav: Uncharted · Home · Product · Use cases · Pricing · Log in (links collapse into a menu below `sm`).
- All conversion CTAs point to the map app: `/dashboard` (demo), `/signup` (CTA label: "Sign up" — never "Claim your shop"), `/login`.

Consumer marketplace routes (`/shops`, `/cart`, `/checkout`, `/flavors`, `/owners`) were built then **cut** — do not restore without user direction. Seed data layer remains for future reuse.

**No secrets on this app.** No Supabase keys, no auth callbacks. Login/account links go to `NEXT_PUBLIC_MAP_ORIGIN`. Guest-first UX.

## Data layer

`src/lib/data/` is the only way components read data. `mockProvider` serves zod-validated seed JSON; `SupabaseProvider` arrives in Phase 4 behind an env flag. Never fetch Supabase or hardcode shop data in components.

## Design rules

- Design source of truth: [`../docs/design-system.md`](../docs/design-system.md). Tokens duplicated in `src/app/globals.css`.
- **Components: shadcn/ui** (`src/components/ui/`, base-nova style, Base UI + cva + `cn` package). Add via `pnpm dlx shadcn@latest add <component>`.
- Palette: sand canvas (#F3E5C8), black ink + 2px black borders with hard 4px offset shadows, red main (#FF4B4B), blue accent (#3D8BFF), white cards. Neobrutalism (neobrutalism.dev components on Base UI).
- Fonts: Bricolage Grotesque (display/heading), Instrument Sans (body), Space Mono (prices/labels). Do not add others.
- Feel: neobrutalist — bold, playful, colorful; chunky type, hard shadows, no gradients/blur.
- Seeded shops are **fictional** Alpharetta shops — never list real businesses without permission.
- Brand name is **Uncharted** — never "Uncharted Sweets"; no Slice branding/references.

## Engineering rules

- Simplicity first; minimal diff; no hacks.
- TypeScript strict, zod at data boundaries.
- `pnpm lint` + `pnpm build` must pass before calling work done.
- Run `pnpm dev` on :3000 and verify in the browser.
- No commits/pushes unless the user asks (see root `../AGENTS.md`). Exception: Devin, below.

## Agent lanes (Cursor vs Devin)

Two agents work in parallel, split by layer. This repo is mostly **Cursor's** lane: it's a taste-first marketing site. Stay in your lane; if a task needs a change in the other lane, make the smallest change that unblocks you and list it under **"Cross-lane changes"** in your summary or PR body.

| Lane | Owner | Paths |
|------|-------|-------|
| Taste + UI | **Cursor** (interactive with Ayush) | `src/app/**`, `src/components/**`, `src/app/globals.css`, `src/lib/fonts.ts`, copy, icons, motion |
| Systems | **Devin** (async) | `src/lib/data/**` (types, seed, provider), config files (`next.config.ts`, `eslint.config.mjs`, `tsconfig.json`), deps, tests, lint/build fixes |

- Devin does not touch copy, layout, or styling — even to "clean up".
- `src/lib/data/types.ts` is the seam. Devin owns it; Cursor may add an optional field (with seed data) when the UI needs it.

**Devin rules:**

- Branch `devin/<short-description>` off `main` (unless the task names a base). Never commit to `feature/*` / `fix/*` / `main`.
- May push its own `devin/*` branches and open **draft** PRs without asking. Never merge, never mark ready for review, never deploy or touch Vercel env vars, never commit `.env*`.
- Running locally: use a git worktree (`git worktree add ~/Desktop/Uncharted-worktrees/site-<desc> -b devin/<desc> main`), not the main checkout. Ports 3000/3001 are reserved; use **3100**: `pnpm exec next dev -p 3100`.
- Done = `pnpm lint` + `pnpm build` green + draft PR whose body says what changed, how it was tested, cross-lane changes, and what Cursor needs to do next.
