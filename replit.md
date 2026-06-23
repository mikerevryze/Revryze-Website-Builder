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
- Optional env: `N8N_WEBHOOK_URL` — n8n webhook URL for lead email notifications (server-side). When set, every lead is also POSTed here; an n8n workflow (Webhook → Send Email) emails the lead to the inbox.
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

- `artifacts/revryze/src/pages/` — Home, Services, CaseStudies (serves /results), About, Apply, LaunchLab, Funnel, Simulator, HowItWorks (dead — redirects to /funnel)
- `artifacts/revryze/src/components/layout/` — Navbar, Footer, Layout, StickyCTA
- `artifacts/revryze/src/hooks/` — use-seo.ts (per-route titles), use-mobile.tsx
- `artifacts/api-server/src/routes/leads.ts` — POST /api/leads (GHL webhook proxy)
- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod schemas (used by server)

## Architecture decisions

- Full dark design system everywhere: ink #060807, carbon #101513, mint #2BF0A6, bone #F4F6F4, slate #8FA39A, border-subtle #1c2821, signal-amber #F0B429, failure-red #ef4444. Space Grotesk display font. Tabular numerals for all stat figures.
- Lead capture never requires a database — `POST /api/leads` validates with Zod, then fans the lead out server-side to every configured destination in parallel: `GHL_WEBHOOK_URL` (CRM) and `N8N_WEBHOOK_URL` (email notification). Each forward is fire-and-forget — one failing destination never breaks the response or blocks the others. Falls back to logging if no webhook env is set. Webhook URLs are never exposed to the client.
- Funnel and Simulator are lazy-loaded (`React.lazy + Suspense`). LaunchLab is also lazy-loaded.
- Logo carousel uses pure CSS `@keyframes marquee` animation instead of embla-carousel to avoid React duplicate hook issues.
- No prices anywhere on the site. No "coaching" or "consulting" language. Only Mike Prince as team member.
- CTA spine: Home → The Funnel → Results → Services → Apply. StickyCTA = Apply only. Every page close points to Apply or the next spine destination.
- Competitor label is always "Marketing/Ad Firm" — never "Generic Agency".
- 394 data point: always framed as "one 13-week window of one client account, four simultaneous prelaunches." Always accompanied by "This is one slice of one engagement, not a career total."

## Nav & Routes

- Nav: The Funnel · Results · Services · Launch Lab · About · [Apply]
- **/** — Home: hero ("See the funnel" primary + "Apply"), logo carousel, problem, funnel teaser, services teaser, results strip, launch lab hook, final CTA
- **/funnel** — Full funnel page: 5 machine sections + campaign timeline + comparison table + closer
- **/results** — Drybar, Beem Light Sauna, Swet Studio case studies (ungated)
- **/services** — Tier selector (Prelaunch OS / Conversion Engineering / Revryze Full Deploy) + guarantee explainer + tier quiz
- **/launch-lab** — Two-tab: "Launch math" (break-even calculator) + "Survival simulator" (game)
- **/about** — Mike Prince founder page with headshot (`/mike-prince.jpg`)
- **/apply** — 6-step intake form → POST /api/leads → thank-you + GHL calendar embed
- **/simulator** — Oregon Trail-style franchise launch simulator (full dark, email gate, localStorage persistence) — still accessible directly
- **/how-it-works** → redirect to /funnel
- **/case-studies** → redirect to /results

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after changing `lib/api-spec/openapi.yaml`
- Do not use embla-carousel-react in the revryze artifact — causes React duplicate instance hook errors. Use CSS marquee animation instead.
- HTML comments (`<!-- -->`) are invalid in JSX — always use `{/* */}` instead
- The `@assets` alias in Vite config points to `attached_assets/` at the monorepo root
- Headshot is at `artifacts/revryze/public/mike-prince.jpg` — used in About (3:4 portrait card, objectPosition 50% 12%) and Funnel (circular 48px, objectPosition 50% 10%)
- Logo carousel order: Strong Pilates, Drybar, HOTWORX, Beem Light Sauna, The Tox, Swet Studio, Health Hax, Delta Crown, Voda, Phenomenal (text placeholders — no logo files uploaded)
- The real call recording is at `artifacts/revryze/public/real-call.wav` (21MB). The audio player in `/funnel` references `/real-call.wav` and `/real-call.mp3` (drop an MP3 in public/ for mobile Safari). Missing-file state is handled gracefully.
- All sample-data references on `/funnel` are labeled "sample slice from live prelaunches" per data accuracy rules.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
