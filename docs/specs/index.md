---
title: BetterPalo release proposals
description: Proposed features, delivery order and acceptance checks for the civic portal.
---

These proposals extend the [roadmap](../roadmap.md). Release labels describe a
suggested order. The roadmap and accepted decisions remain authoritative until
maintainers approve changes. The [deployment record](https://betterpalo-betterpalo.docs7.io/specs/implementation)
shows which parts shipped together in December 2026, including the boundary
layer. Facility locations still need verification. Track remaining scope
decisions in [#104](https://github.com/BetterPalo/BetterPalo/issues/104).

| Stage | Resident outcome | Start when |
| --- | --- | --- |
| [v2 readiness](readiness.md) | Check a civic record, find a hotline and understand site privacy | Current release candidate is available |
| [v2.1 Explore Palo](explore-palo.md) | Find a service destination or look up a barangay | Verified locations or census records exist |
| [v2.2 resident services](resident-services.md) | Prepare for an errand, including offline | Guide review and translation capacity is available |
| [v3 civic information](civic-information.md) | Explore boundaries, public records and local history | Each dataset has a source, reuse terms and maintainer |

## Shared acceptance criteria

- Use static Astro pages and shared English and Filipino components. Each route
  below implies a corresponding /fil/ route. Keep language switching on the
  same record. Identify pending translations and mark source text by language.
- Validate content at build time and apply [publication rules](../data-sources.md)
  before generating HTML, map data, search entries, links or sitemap entries.
  Include the official source, date checked and a correction link that identifies
  the record. Test that unverified records never appear in public output.
- Serve the essential answer as HTML with scripts disabled. Meet WCAG 2.1 AA.
  Check keyboard focus, screen reader labels, contrast, reduced motion and
  layout at 360px and 1280px in both languages.
- Run type checks, lint, unit tests, production build with Pagefind, browser
  tests and accessibility checks. Record performance against the existing
  Lighthouse budgets and follow the [page checklist](../page-review-checklist.md).
- Preserve the unofficial notice. Exclude accounts, payments, applications,
  citizen submissions, live feeds and a CMS from this work.

## Navigation

Keep search and language switching visible. Group published destinations
under Services (tasks), Government (offices and records), Explore Palo
(places and statistics), Community (hotlines and local resources) and More
(help, sources and policies). Keep emergency access in the hero. Reuse the
route registry across mobile navigation, desktop navigation and sitemap.
Only show groups with published destinations. Test opening, Escape, focus
return and the active page in both menus.
