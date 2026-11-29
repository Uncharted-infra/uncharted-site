# AGENTS.md — uncharted-site (platform landing)

## Project overview

**uncharted.sh** — the public-facing site for Uncharted. Copy is **geo-agnostic** — any sweets shop can sign up; do not reintroduce city/neighborhood references to the site copy.

Stack: Next.js 16 (App Router) + React 19 + Tailwind v4 + TypeScript strict + **shadcn (base-nova, Base UI primitives)**. pnpm. Dev on **:3000**.

Uncharted is a **platform for independent sweets-shop owners** — not a physical store and (for now) not a consumer ordering marketplace. The site's job is owner acquisition:

- `/` — landing. Owner-first pitch: hero + product-mock dashboard preview, flavor-trend marquee, how-it-works, network insights, CTA.
- `/platform` — module tour (Overview, Orders, Inventory, Flavor Lab) built from the demo cards + how-it-works steps.
- `/pricing` — free-while-building plan, early shop promise, roadmap, pricing FAQ.
- Nav: Uncharted · Home · Platform · Pricing · Log in.
- All conversion CTAs point to the map app: `/dashboard` (demo), `/signup` (CTA label: "Sign up" — never "Claim your shop"), `/login`.

Consumer marketplace routes (`/shops`, `/cart`, `/checkout`, `/flavors`, `/owners`) were built then **cut** — do not restore without user direction. Seed data layer remains for future reuse.

**No secrets on this app.** No Supabase keys, no auth callbacks. Login/account links go to `NEXT_PUBLIC_MAP_ORIGIN`. Guest-first UX.

### Data layer

`src/lib/data/` is the only way components read data. `mockProvider` serves zod-validated seed JSON; `SupabaseProvider` arrives in Phase 4 behind an env flag. Never fetch Supabase or hardcode shop data in components.

### Design rules

- Design source of truth: [`../docs/design-system.md`](../docs/design-system.md). Tokens duplicated in `src/app/globals.css`.
- **Components: shadcn/ui** (`src/components/ui/`, base-nova style, Base UI + cva + `cn` package). Add via `pnpm dlx shadcn@latest add <component>`.
- Palette: sand canvas (#F3E5C8), black ink + 2px black borders with hard 4px offset shadows, red main (#FF4B4B), blue accent (#3D8BFF), white cards. Neobrutalism (neobrutalism.dev components on Base UI).
- Fonts: Bricolage Grotesque (display/heading), Instrument Sans (body), Space Mono (prices/labels). Do not add others.
- Feel: neobrutalist — bold, playful, colorful; chunky type, hard shadows, no gradients/blur.
- Seeded shops are **fictional** Alpharetta shops — never list real businesses without permission.
- Brand name is **Uncharted** — never "Uncharted Sweets"; no Slice branding/references.

## Project structure

- `src/app/` - App Router pages: `/`, `/platform`, `/pricing`
- `src/components/ui/` - shadcn/ui primitives; `src/components/` - site sections
- `src/lib/data/` - data provider (`mockProvider`, seed JSON, zod schemas)
- No `tests/` yet; the test harness is @devin's to add.

## Setup & build

```bash
pnpm install           # pnpm 12 may exit 1 on ignored builds (unrs-resolver); lint/build still work
pnpm dev               # http://localhost:3000
pnpm build
```

## Testing

```bash
pnpm lint              # eslint
pnpm build             # also typechecks (TypeScript strict)
# no test suite yet: when @devin adds one, add `pnpm test` and the single-test command here
```

- `pnpm lint` + `pnpm build` (and tests once they exist) must pass before committing.
- Run `pnpm dev` on :3000 and verify in the browser.
- Never delete, weaken, or rewrite a test to make a change pass.
- Do not claim that an interrupted or timed-out run passed.

## Code style

- Linter: ESLint (`pnpm lint`). Run it; do not hand-format.
- TypeScript strict, zod at data boundaries. Simplicity first; minimal diff; root causes, not patches.
- Follow the patterns already in neighboring files.
- Do not add comments that restate the code.
- Do not reformat code you are not otherwise changing.

## Git workflow

- Branch from `main`; PRs target `main`.
- Commit format: Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, ...), with the Linear issue ID in the PR title.
- **Always commit, push, and open a PR for your work** — every PR gets a Vercel preview link, which is how Ayush reviews it.
- **Never merge to `main`** and never push or force-push to `main`. Ayush reviews the previews and picks what to merge.
- All CI checks (incl. the Vercel preview build) must pass before a PR is ready.

## Cursor + Devin coordination

Two agents work these repos in parallel. **Linear is the single source of truth** ([Uncharted project](https://linear.app/tidewater-labs/project/uncharted-a87adf87af9c)); nobody works on anything that is not a Linear issue in today's approved plan.

### Who owns what

| Agent | Owns | Never touches |
|---|---|---|
| **@cursor** (Cursor automation) | Pure frontend: pages, components, styling, copy, client-side state, wiring UI to the data shapes given in its issue. | Data providers, Supabase/migrations, auth, API routes, secrets, test harness. |
| **@devin** (PM's Devins) | Backend and test harness: `src/lib/data/` providers and zod schemas, Supabase schema/RLS, auth, API routes, tests and test tooling. | Visual/UI work beyond what a test or a data contract needs. |

Each Linear build issue is split into a backend issue (@devin) and a frontend issue (@cursor). The frontend issue carries the API and data shapes it builds against, so Cursor can start on mock data before the backend lands.

### Morning email = the work order

Every morning the PM sends the approved plan to ayush@uncharted.sh. That email is each agent's instructions for the day:

- The body is split into an `@cursor` section and an `@devin` section. Each agent reads **only its own section**.
- Inside a section, each command set (one task: Linear issue, repo, branch, what to do, done-when) is separated by a line of exactly `-----`. Take them top to bottom, one at a time.
- If a command set depends on the other agent's work, it says so (`depends on: <branch or Linear issue>`).

Example:

```
@cursor
Linear: UNC-12 frontend — Inventory low-stock badges
Repo: uncharted-map  Branch: cursor/unc-12-low-stock-badges
Data shape: InventoryItem { id, name, onHand, reorderAt } from dataProvider.listInventory()
Done when: badges render on mock data; pnpm lint + pnpm build pass
-----
Linear: UNC-14 frontend — ...

@devin
Linear: UNC-12 backend — listInventory() in MockProvider + SupabaseProvider
Repo: uncharted-map  Branch: devin/unc-12-inventory-provider
Done when: provider + zod schema + tests pass
-----
Linear: UNC-15 backend — ...
```

### Branches and worktrees

- Never work on `main` and never share a branch. Cursor uses `cursor/<linear-id>-<slug>`; Devin uses `devin/<linear-id>-<slug>`.
- Each agent works in **its own git worktree**, so the two never trample each other's checkout:
  `git worktree add ../<repo>-cursor -b cursor/<linear-id>-<slug> origin/main` (Devin: `../<repo>-devin`, `devin/...`).
- Before starting each command set: `git fetch origin` and look at what the other agent has pushed (`git log origin/main..origin/<their-branch>`) so you build on the current contract.

### Push, check each other, merge

1. Commit small, focused commits; run `pnpm lint` + `pnpm build` (and tests when present) before pushing.
2. Push your branch and open a PR to `main` titled with the Linear issue ID; link the PR on the Linear issue.
3. Review the other agent's open PR for the same Linear issue: Devin checks that Cursor's UI uses the agreed data shapes; Cursor checks that Devin's provider output renders. Leave comments on the PR, never push to the other agent's branch.
4. When frontend depends on backend, the backend PR merges first; the frontend branch then rebases on `origin/main`.
5. **Ayush merges.** He reviews each PR's Vercel preview and picks what to merge; agents never merge.
6. Anything blocked or unclear goes on the Linear issue and into the PM's EOD report — not improvised.

## Boundaries

- Do not modify unrelated files or widen scope beyond the command set you were given.
- Do not add dependencies without asking.
- Never commit secrets, API keys, or .env files.
- If a command fails, report the failure. Do not guess or present assumptions as confirmed results.
