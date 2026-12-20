---
title: v2 and v3 implementation record
description: What shipped on December 12, 2026 and which checks remain open.
---

[PR #107](https://github.com/BetterPalo/BetterPalo/pull/107) shipped on
December 12, 2026 at `066c704`. See [release evidence](../launch/readiness.md)
and [#105](https://github.com/BetterPalo/BetterPalo/issues/105) for follow-up work. Decisions about the remaining proposals stay
in [#104](https://github.com/BetterPalo/BetterPalo/issues/104).

## What residents can use

- The header groups published routes. English and Filipino profiles preserve
  the current office or barangay when switching languages. Pagefind indexes
  guides, offices and geographic information.
- The hotline directory and home page use the same published numbers.
  Privacy, sources, common questions and document links explain the service.
  Business and health pages use the existing guides.
- The homepage shows a local map preview. Activating the map loads Leaflet
  and OpenStreetMap tiles. The full map offers a separate boundary layer.
  [Boundary provenance](../data-sources.md#palo-barangay-outlines) explains
  how to regenerate it. The 2018 boundaries and 2024 census have different
  reference dates. Office locations require their own evidence.
- Related guides, printable checklists, sharing and offline reading support
  a visit to the office. See [offline controls](../decisions/0018-offline-reading.md)
  and the [translation workflow](../launch/filipino-review.md).
  The reviews page shows check dates. The change log shows the latest
  recorded change per guide, without treating a recheck as a changed rule.
- The council and procurement indexes cover one session and one historical
  notice. The open data download contains public legislation metadata.
  Original scans remain with their publishers.

## Verification and follow-up work

The [release checklist](../roadmap.md#v2-release-checklist) links the active
issues. The content work below can proceed alongside release testing.

- Repeat lookup, print, original-document and keyboard checks on a physical
  phone and the deployed build. Confirm actual hosting logs, analytics and
  retention settings before signing off on privacy disclosures.
- Confirm the archive publisher and Palo-specific audit and disclosure
  files. The [source review](../research/explore-sources.md) identifies
  leads. A report listing alone does not prove a file can be downloaded.
- Obtain verified office coordinates, building details and maintained
  barangay contacts. The Charter supports a written EBOSS destination only.
- Use the [guide inventory](../research/next-guide-batch.md) to pursue the
  50-guide target. Each new guide needs independent checking. Filipino
  reviews, the Waray pilot and online business transactions remain pending.
- Source and assign maintainers for facility, education, transport, disaster,
  history, event, project and budget records before publishing those pages.
  Broader notices still need owner and expiry handling. Tourism photography
  requires reuse permission. No live dashboards or submissions were added.
