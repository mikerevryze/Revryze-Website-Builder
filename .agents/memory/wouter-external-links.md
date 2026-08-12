---
name: Wouter links and configurable URLs
description: Why booking/scheduler CTAs must not use wouter Link when the URL may become external
---

Rule: any CTA whose href comes from config and may later point to an external URL (e.g. a Calendly/GHL scheduler) must render a native `<a>` for external URLs. Wouter's `Link` intercepts clicks and routes client-side, silently breaking external navigation.

**Why:** The Revryze BOOKING_URL starts as an internal `/apply` fallback but will be swapped for an external scheduler. A shared `BookCallLink` component (src/components/BookCallLink.tsx in artifacts/revryze) switches between `<a>` and `Link` based on whether the URL starts with http, and fires the `book_call_click` analytics event.

**How to apply:** When adding new booking CTAs on the Revryze site, use `BookCallLink`, never a raw `Link href={BOOKING_URL}`.
