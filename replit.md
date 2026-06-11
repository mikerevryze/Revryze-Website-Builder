# Revryze

A full marketing website for Revryze (revryze.com) — a pre-sale agency that sells founding memberships for brick-and-mortar franchise brands during their construction window, so locations open at break-even.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/revryze run dev` — run the Revryze frontend (port assigned by workflow)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `GHL_WEBHOOK_URL` — GoHighLevel webhook URL (server-side, never exposed to client)
- Optional env: `VITE_GHL_CALENDAR_URL` — GoHighLevel booking calendar embed URL (for /apply thank-you step)
- Optional env: `DATABASE_URL` — Postgres connection string (not required — leads are forwarded to GHL webhook)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19, Vite 7, Tailwind CSS v4, shadcn/ui, Framer Motion, wouter (routing), TanStack Query, Recharts, react-hook-form + zod
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (optional — not used by default)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/revryze/src/pages/` — 7 page components (Home, HowItWorks, Services, Simulator, CaseStudies, About, Apply)
- `artifacts/revryze/src/components/layout/` — Navbar, Footer, Layout, StickyCTA
- `artifacts/revryze/src/hooks/` — use-seo.ts (per-route titles), use-mobile.tsx
- `artifacts/api-server/src/routes/leads.ts` — POST /api/leads (GHL webhook proxy)
- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod schemas (used by server)

## Architecture decisions

- Hybrid light/dark design system: marketing sections use light theme; calculator, simulator, stat panels, and comparisons use dark "instrument panel" theme (`#0a0a0a` bg). Sections switch theme explicitly via `className="dark"`.
- Brand green `#00F5A0` extracted from Revryze logo — defined as `--primary` in CSS variables. Used as the single accent color everywhere.
- Lead capture never requires a database — `POST /api/leads` validates with Zod, then proxies to `GHL_WEBHOOK_URL` server-side (webhook URL never exposed to client). Falls back to logging if env not set.
- Simulator is lazy-loaded (`React.lazy + Suspense`) to keep marketing pages fast.
- Logo carousel uses pure CSS `@keyframes marquee` animation instead of embla-carousel to avoid React duplicate hook issues.
- No prices anywhere on the site. No "coaching" or "consulting" language. Only Mike Prince as team member.

## Product

- **/** — Home: hero, logo carousel, problem section (dark), how-it-works teaser, services teaser, case study strip, mini calculator hook (dark), final CTA
- **/how-it-works** — Full break-even calculator (dark), comparison table, 120-day timeline, guarantee explanation
- **/services** — Interactive tier selector (Prelaunch OS / Conversion Engineering / Revryze Full Deploy), tier quiz
- **/simulator** — Oregon Trail-style franchise launch simulator (full dark, email gate, localStorage persistence)
- **/case-studies** — Drybar, Beem Light Sauna, Swet Studio case studies (ungated)
- **/about** — Mike Prince founder page
- **/apply** — 6-step intake form → POST /api/leads → thank-you + GHL calendar embed

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after changing `lib/api-spec/openapi.yaml`
- Do not use embla-carousel-react in the revryze artifact — causes React duplicate instance hook errors. Use CSS marquee animation instead.
- HTML comments (`<!-- -->`) are invalid in JSX — always use `{/* */}` instead
- The `@assets` alias in Vite config points to `attached_assets/` at the monorepo root
- Logo carousel uses plain-text brand names as placeholders (no logo files provided). To add real logos: upload each brand's PNG to `artifacts/revryze/public/logos/<brand>.png` and update the logos array in `Home.tsx` to use `<img>` tags with consistent height (~32–40px).
- The real call recording is at `artifacts/revryze/public/real-call.wav` (21MB). The audio player in `/funnel` Section 6 references `/real-call.wav` and `/real-call.mp3` (drop an MP3 in public/ for mobile Safari). Missing-file state is handled gracefully.
- All sample-data references on `/funnel` are labeled "sample slice from live prelaunches" per data accuracy rules.
- Logo carousel uses plain-text brand names as placeholders. To add real logos: upload each brand's PNG to artifacts/revryze/public/logos/<brand>.png and update the logos array in Home.tsx to use <img> tags.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
