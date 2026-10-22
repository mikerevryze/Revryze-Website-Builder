---
name: Unlisted recordings
description: Search-exclusion and discoverability constraints for the call-sharing pages.
---

The user requires the call-recording pages to remain unlisted: no links from navigation, footer, sitemap, or other site content; no recording directory or index; and no listing in robots.txt. Pages must use `noindex, nofollow`, and audio responses must carry `X-Robots-Tag: noindex, nofollow`.

**Why:** The user explicitly requested share-by-URL recordings, not a publicly discoverable call library. Unlisted does not mean authenticated or private.

**How to apply:** Preserve these exclusions when adding routes, generating sitemaps, changing SEO, or adding site navigation. Do not automatically include listening routes in route-discovery features.
