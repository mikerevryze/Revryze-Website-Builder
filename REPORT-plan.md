# Revryze SEO, Indexing, and Trust Signals — Phase 1 Discovery

## Checkpoint status

- This report completes **Phase 1 only** of the attached request.
- No application source, configuration, dependency, or deployment files were changed. No build or tests were run.
- Do not proceed to Phase 2 or publish/deploy until Mike has reviewed this report and explicitly approved continuing.
- The request's source-of-truth paths need reconciling: the brief names `src/seo/routes.ts` and `SOCIAL_PROFILES`, but neither currently exists. The route table is in `src/App.tsx`; page metadata is distributed across page components and `src/hooks/use-seo.ts`; contact and booking values are in `src/config/site.ts`.

## Current architecture and deployment

| Area | Current state |
|---|---|
| Web artifact | `artifacts/revryze`, a React + Vite single-page application using Wouter. |
| Artifact routing | `artifacts/revryze/.replit-artifact/artifact.toml:1-6` declares a web artifact with path routing. |
| Development command | `pnpm --filter @workspace/revryze run dev` (`.replit-artifact/artifact.toml:12-18`); package script invokes `vite --config vite.config.ts --host 0.0.0.0` (`package.json:6-10`). |
| Production build | `pnpm --filter @workspace/revryze run build`, which invokes `vite build --config vite.config.ts` (`artifact.toml:20-23`, `package.json:6-10`). |
| Build output | Vite writes `artifacts/revryze/dist/public` (`vite.config.ts:57-60`); this is also the configured `publicDir` (`artifact.toml:20-23`). |
| Current production serving | The Revryze web artifact is configured with `serve = "static"` and rewrites `/*` to `/index.html` (`artifact.toml:20-27`). This means the site currently has no Revryze-specific Node server to issue HTTP redirects/status codes, set route-aware response headers, or implement brotli-first negotiation. |
| Root deployment configuration | `.replit:3-9` says `deploymentTarget = "autoscale"`; this coexists with the artifact's static production serving configuration above. The artifact-level configuration is what Phase 3 must address. |
| Other server | `artifacts/api-server` is a separate API artifact with an Express app mounted under `/api`; it handles lead submissions and is not the server currently serving the Revryze website (`artifacts/api-server/.replit-artifact/artifact.toml`, `src/app.ts`, `src/routes/index.ts`). |
| Runtime requirements | Vite configuration requires `PORT` and `BASE_PATH`; the artifact provides `PORT = "25224"` and `BASE_PATH = "/"` (`vite.config.ts:7-27,61-74`; `artifact.toml:29-31`). |
| Framework versions | React and React DOM `19.1.0`, Vite `^7.3.2`, Wouter `^3.3.5` (`pnpm-workspace.yaml:59-66`; Revryze dependencies in `package.json`). The existing installed Vite build output identifies Vite `7.3.3`. |
| Shared HTML head | There is one HTML template, `artifacts/revryze/index.html`. It contains the existing Google tag `G-JYE520TK8T` and Microsoft Clarity tag `yd3hfp2nei`; preserve both during the SEO work. |

**Phase 3 deployment gate:** the brief itself says that if the website is Static, Phase 3 needs Autoscale because Static cannot send the required `Location` and `Content-Encoding` headers. The Revryze artifact is presently configured for static serving, notwithstanding the root `.replit` autoscale declaration. Treat changing the website production service to a Node process on Autoscale as a deployment-configuration change requiring Mike's explicit approval before implementation. Keep the existing API artifact distinct unless the approved design explicitly extends it.

## Routes, page titles, and metadata

### Existing routes

Routes are registered inline in `artifacts/revryze/src/App.tsx:41-70`; there is no route registry at `src/seo/routes.ts`.

| Path | Current behavior/component | Current client-set title |
|---|---|---|
| `/` | Home | `Revryze \| We sell memberships` |
| `/funnel` | Lazy-loaded Funnel | `Revryze \| The Prelaunch Funnel` |
| `/results` | CaseStudies | `Results \| Revryze` |
| `/services` | Services | `Services \| Revryze` |
| `/launch-lab` | Lazy-loaded LaunchLab | `Launch Lab \| Revryze` |
| `/always-on` | Lazy-loaded AlwaysOn | `Always On \| Revryze` |
| `/about` | About | `About \| Revryze` |
| `/apply` | Apply | `Apply to work with us \| Revryze` |
| `/privacy` | Privacy | `Privacy Policy \| Revryze` |
| `/terms` | Terms | `Terms & Conditions \| Revryze` |
| `/how-it-works` | Dedicated, lazy-loaded HowItWorks page | `How It Works \| Revryze` |
| `/simulator` | Client-side replacement navigation to `/`; the Simulator component exists but is not registered | The dormant Simulator component has `Prelaunch survival simulator \| Revryze`, but it is not used for this route |
| `/case-studies` | Client-side replacement navigation to `/results` | No separate route metadata |
| Any unmatched path | NotFound component | No route-specific title or `noindex` metadata is set |

Route-specific titles and descriptions are declared by `useSEO(...)` calls in the page components, then applied by `src/hooks/use-seo.ts:3-33` in a React `useEffect`. That hook updates the document title, meta description, `og:title`, and `og:description`; it does not update canonical, `og:url`, `og:site_name`, OG image, or Twitter tags. These page values are therefore not in the initial HTML response.

The shared shell's default tags are in `artifacts/revryze/index.html:6-19`: a default title, description, robots directive, OG/Twitter title and description, OG/Twitter image, OG type, and icons. No canonical tag, `og:url`, or `og:site_name` was found. The static sitemap is `artifacts/revryze/public/sitemap.xml` and currently contains 11 URL entries (`:3-14`).

### Routes requested by the brief but absent today

- Five vertical pages: `/boutique-fitness`, `/wellness-studios`, `/recovery-studios`, `/med-spa-beauty`, and `/pickleball-clubs`.
- `/press`, press-release detail routes, and `/insights` plus article routes.
- There are no current `src/seo/routes.ts`, `src/content/press.ts`, `src/content/clientLogos.ts`, `src/content/caseStudies.ts`, `src/content/badges.ts`, or insights content files.

### Current runtime structured data

`artifacts/revryze/src/main.tsx:6-24` creates and appends Organization JSON-LD before calling `createRoot`. It uses the email and telephone from `src/config/site.ts`, and currently supplies organization name, URL, and a partial address (Charlotte, NC, US). This is browser-time injection, not static HTML. The current shared template only contains a comment referring to the runtime injection.

## Render-time browser API and hydration audit

- No `localStorage` or `sessionStorage` usage was found in `artifacts/revryze/src`.
- `src/main.tsx:8-26` reads and writes `document` at module/entry execution and uses `createRoot`. For the requested server prerender, split the browser-only client entry from a server entry; the server render must not execute that code.
- `src/hooks/use-seo.ts:4-32` uses `document` only in an effect. Event handlers in Apply and LaunchLab read `window.location`; these execute on interaction rather than render. `Funnel.tsx` and several hooks/components use browser APIs inside effects.
- Hydration-sensitive module-scope checks exist in Funnel components: `FunnelSection.tsx:4`, `NurtureAnatomy.tsx:4`, `PhoneUI.tsx:19-22`, and `BeTheLead.tsx:319-321` check `window.matchMedia` while their modules load. `typeof window` avoids a server exception, but the server's false value can disagree with the browser's reduced-motion setting and produce mismatched initial attributes/behavior. Move this preference behind a hydration-safe hook or keep server and initial client output identical.
- `Footer.tsx:77` calls `new Date().getFullYear()` during render; a build/render close to New Year's could differ from the browser during hydration. Consider a stable year source if it proves relevant.
- The brief's `hydrateRoot` requirement therefore needs a dedicated hydration pass, not a mechanical `createRoot` replacement.

## Timed-lead claims to update in Phase 2

Every current source match that makes a 60-second/first-minute lead-response claim:

| File and line | Current wording/reference |
|---|---|
| `src/pages/Home.tsx:52` | `<60 sec` stat |
| `src/pages/Home.tsx:99` | “Under 60 seconds to first contact” |
| `src/pages/Home.tsx:216` | “answer every lead in under 60 seconds” |
| `src/pages/Home.tsx:270` | “answer in under 60 seconds” |
| `src/pages/Home.tsx:560` | “contacted in under sixty seconds” |
| `src/pages/Services.tsx:128` | “Sub-60-second text and call” |
| `src/pages/AlwaysOn.tsx:31` | `<60 sec` stat |
| `src/pages/AlwaysOn.tsx:43` | “Sub-60-second text and call” |
| `src/pages/AlwaysOn.tsx:91` | “reached in under 60 seconds” |
| `src/pages/AlwaysOn.tsx:112` | “reach them in under 60 seconds” |
| `src/pages/About.tsx:202` | “Under sixty seconds to first contact” |
| `src/pages/HowItWorks.tsx:61` | “reach them in under sixty seconds” |
| `src/components/funnel/sections/FunnelSection.tsx:32` | “within the first minute” |
| `src/components/funnel/sections/NurtureAnatomy.tsx:113` | “inside the first minute” |

Phase 2 should follow the brief's precise replacements, preserve each sentence except where the brief specifically requires the Always On sales outcome wording, and log each before/after in the final summary. References to leads that are 60–83 days old or 60–80 days earlier are campaign-age claims, not response-time claims, and should not be changed.

## Navigation, CTAs, booking, footer, and results logos

- Shared layout order is Navbar, StickyCTA, Footer (`src/components/layout/Layout.tsx:10-19`).
- Navbar links About, Services, How It Works, Results, and Apply; desktop/mobile booking links use `BookCallLink` (`Navbar.tsx:14-19,36-58,72-109`).
- StickyCTA appears after scroll and includes booking and Apply (`StickyCTA.tsx:10-20,40-60`).
- The footer has contact information, company/content links, legal links, Studio Calculator, Inside Funnel, Always On, and Apply. It currently has no booking CTA, LinkedIn link, vertical links, or visible street address (`Footer.tsx:11-80`).
- `BOOKING_URL` is centralized in `src/config/site.ts:21-25` and matches the brief's LeadConnector booking URL. Apply links generally use `/apply`. CTA labels/placements are not all unified under the `PRIMARY_CTA`/`SECONDARY_CTA` objects named in the brief.
- The Services and How It Works “Book a discovery call” CTA wording currently links to `/apply` (`Services.tsx:43-47`, `HowItWorks.tsx:111-112`), rather than the primary booking URL. The footer also lacks the brief's primary booking CTA.
- The existing booking event is `book_call_click` with placement; the brief asks to use `cta_book_call_click` with path in Phase 7. `src/lib/analytics.ts` is the shared analytics helper. Keep the Google tag and Clarity scripts in the shared HTML template and preserve their loading behavior.
- The Home marquee's eight logo/name entries are in `src/pages/Home.tsx:12-31`: **Strong Pilates, Drybar, HOTWORX, Beem Light Sauna, The Tox, Swet Studio, Voda, and Phenomenal**. Record these for Mike's permission review; do not add brands.
- Results cards are hard-coded in `src/pages/CaseStudies.tsx:70-115`. `CLIENT_NAMES_PUBLIC` in `src/config/site.ts:10-16` is false and documents anonymization for Strong Pilates and Beem Light Sauna in the cards, while those names are currently visible in the Home logo strip. Phase 10 must not silently broaden disclosure.
- Candidate Revryze brand images exist (`artifacts/revryze/public/revryze-icon.png`, `revryze-wordmark.png`, and assets under `attached_assets`). The suitable file's dimensions and suitability as a square 512px+ `/logo.png` have not been verified. Verify during Phase 5; if no suitable existing asset qualifies, stop and ask rather than redraw one.

## Current build output and `/funnel` size

Existing `dist/public/assets` sizes, raw bytes (not gzip/brotli):

| Output | Bytes |
|---|---:|
| `index-D7EzyG3K.js` | 518,853 |
| `Funnel-DeXC12EE.js` | 481,067 |
| `LaunchLab-BiYoHvCx.js` | 24,794 |
| `AlwaysOn-KHqHo0l8.js` | 9,816 |
| `HowItWorks-C4qb6oK-.js` | 8,894 |
| `index-KbT88QEw.css` | 114,299 |

`/funnel` is lazy-loaded at the route boundary (`src/App.tsx:17,47-49`), but its page imports and renders several large sections (`src/pages/Funnel.tsx:4-13,25-39`). The source graph includes Recharts in `components/funnel/sections/DataSection.tsx:1-3` and Framer Motion throughout interactive funnel sections. Lazy loading therefore isolates the experience from initial route loading but does not reduce the chunk's own size. This attribution is qualitative; no bundle analyzer has been run. Phase 3 should capture actual before/after bundle sizes as requested.

## Ordered implementation plan and risks (Phases 2–12)

### Phase 2 — Prerender, metadata, and claim correction

Implement the requested custom Vite SSR render and build-time prerender without replacing Wouter. Add `src/entry-server.tsx` and the prerender script, emit route HTML with content in `#root`, hydrate on the client, and emit `404.html` with `noindex`. Skip `/simulator` and `/case-studies` as specified. Establish route metadata in a new route registry because `src/seo/routes.ts` currently does not exist; have both prerendering and the existing client navigation metadata update read from that one source. Apply the brief's exact titles, write unique descriptions within its limits, keep existing H1s, and correct only the specified response-time claims (plus required Always On membership-sales wording).

**Risks:** client-only `document` entry code and module-level `matchMedia` checks can break SSR or hydration; dynamic imports and page-specific hooks currently split route/content metadata; changing metadata/copy must not change any other copy or existing stats. Validate initial HTML and hydration, and inventory every copy change.

### Phase 3 — Node static-file server

Only after approval of the deployment-mode change, serve prerendered output using the specified Express/Hono Node server. Implement the exact one-hop redirects while preserving query strings, real 404 and missing-asset responses, correct robots/sitemap content types, build-time `.br`/`.gz`, brotli-first selection with `Vary`, and cache policy. Keep the current API server's lead routes intact. Measure the main and Funnel chunks before/after any lazy-loading changes and write `REPORT-bundle.md`.

**Risks:** current Revryze production serving is static with a catch-all rewrite, so it cannot satisfy the requested response behavior. Changing it to an Autoscale process changes operational configuration and may affect deployment startup, cost, health checks, and the API/web path boundary. Test every route, redirect, and missing asset before publishing; do not change DNS, www, or WordPress.

### Phase 4 — Canonicals and absolute OG metadata

Generate one clean canonical and matching `og:url` for each indexable prerendered route; add `og:site_name`, the absolute OG/Twitter image URLs, and verified image dimensions. Keep these out of the shared template so each generated route receives its own values; update them on client navigation. Do not add canonicals to 404 or redirect pages.

**Risks:** canonical URL normalization must follow `https://revryze.com` plus path, omit non-root trailing slashes, preserve `/` for Home, and avoid query-string duplication.

### Phase 5 — Static JSON-LD and trust details

Replace browser-time Organization injection with build-time JSON-LD derived from site config. Add the requested WebSite, Organization, Person and per-route Service blocks, full Huntersville NAP, company LinkedIn `sameAs`, founder details only from supplied/verified values, and the footer NAP/LinkedIn/vertical/Press links. Use the existing brand asset only if it meets the brief's square 512px minimum. Add no offer, price, rating, unverified relationship, or invented founder social profile.

**Risks:** current config lacks the street address, SOCIAL_PROFILES, and MIKE_LINKEDIN_URL; the brief supplies company LinkedIn and NAP but no founder LinkedIn. Confirm that only the supplied verified facts are emitted. Verify schema placement and output on Home, About, and a vertical page.

### Phase 6 — Build-generated sitemap

Generate `dist/sitemap.xml` from the route registry after prerendering. Include every indexable vertical, Press, and published Insights route; exclude redirects, noindex routes, and 404. Derive lastmod from the latest commit date across each route's sources, with the specified route-registry fallback; do not stamp build time. Remove the old hand-authored sitemap and keep robots.txt with allow-all plus the canonical sitemap URL.

**Risks:** route sources may not have commit dates; ensure fallback behavior is stable and generated XML is valid. Do not include unpublished content.

### Phase 7 — CTA consistency

Create/use the specified primary and secondary CTA sources of truth. Replace the incorrect Services and How It Works discovery/apply links with the primary booking CTA; place the primary booking anchor in header, every applicable hero/closing section, and footer. Keep Apply secondary. Use `BookCallLink`/the existing analytics helper and record `cta_book_call_click` with path as specified; audit remaining CTA mismatches.

**Risks:** keep booking URL exactly as currently configured and don't turn every CTA into a modal/button; real anchors must exist in prerendered markup and open the booking destination correctly.

### Phase 8 — Five vertical pages

Add the five specifically requested pages using the existing design system, supplied per-page title/H1/subhead/FAQ copy and order, distinct descriptions, both CTAs, service blocks, and internal links. Add the page links in the footer or navigation as specified and include each route in prerendering and the sitemap.

**Risks:** use only the provided facts and text; do not add outcome, franchise, clinical, or operational claims beyond the brief. Keep page descriptions within 155 characters.

### Phase 9 — Press

Add the requested press data model and Press/list/detail pages. Seed the named items only as `published: false`; render nothing for unpublished entries. Separate paid/sponsored media partnerships from earned, permission-confirmed features. Provide the media kit only with approved existing assets and the given boilerplate.

**Risks:** no source content or publication permission is currently registered. Do not present a seed item as published or imply an earned endorsement.

### Phase 10 — Permission-gated case studies, badges, and logo data

Move case studies and logo entries into the specified content modules. Render a case study only when both `published` and `writtenPermission.onFile` are true; keep `sourceNote` private. Render the footer badge strip only for official provided embeds; start empty. Move the eight existing Home logo entries to `clientLogos.ts` with `show` defaulting to true, preserving current visibility while listing every name for Mike's permission review.

**Risks:** homepage logo visibility and card anonymization currently differ. Preserve the current visible list as requested, but obtain the permission review before claiming endorsement or adding any names.

### Phase 11 — Insights skeleton

Add the front-matter reader and prerender pipeline for Insights only if content exists. Exclude drafts everywhere. With zero published entries, `/insights` must return 404 and have no incoming links. Published articles receive canonical URLs, Article JSON-LD using the approved author/organization identifiers, and the primary CTA.

**Risks:** the site currently has no Insights content or route. Avoid thin/empty indexable pages and do not fabricate articles.

### Phase 12 — Manual IndexNow

Read `INDEXNOW_KEY` from Replit Secrets only. If unset, skip and log; never generate, guess, or hardcode a key. Add the specified key-verification endpoint and a manual-only command that diffs against the committed last sitemap and posts new/changed URLs. Do not run it on server boot and do not run the command until Mike has reviewed the reports and explicitly asks.

**Risks:** the secret must not appear in source, logs, or this report. Handle provider responses as specified and keep IndexNow submission separate from the publishing flow.

## Acceptance and stop conditions

After approved implementation, run the attached brief's preview acceptance checks against the full requested route set: route HTML/H1/CTA/JSON-LD, unique titles, no stale response-time claims, 404/noindex behavior, HTTP redirects, compression/cache headers, absolute OG data, contact/LinkedIn details, valid sitemap and live indexable URLs, no unpublished press or unauthorized badges/case studies, and `/insights` behavior. Validate JSON-LD on Home, About, and Pickleball; check hydration logs, analytics, and booking behavior. Save the requested output as `REPORT-tests.md`.

For the current checkpoint, stop here. **Do not edit app code, change deployment configuration, run IndexNow, publish, or deploy** until Mike reviews `REPORT-plan.md` and approves the next phase.