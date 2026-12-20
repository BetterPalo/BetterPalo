---
title: Resident services and offline reading
description: Expand guide coverage, review translations and support residents on slow connections.
---

Apply the [shared checks](index.md#shared-acceptance-criteria). A resident
should find the correct task, prepare a checklist and reach the right office.

## Guide coverage

The second batch closed in [#96](https://github.com/BetterPalo/BetterPalo/issues/96). Use the
[shortlist](../research/next-guide-batch.md#next-candidates-for-review)
to prioritize the next batches by resident demand and Charter coverage.
Start with Civil Registrar [#114](https://github.com/BetterPalo/BetterPalo/issues/114), Social Welfare [#117](https://github.com/BetterPalo/BetterPalo/issues/117) and Municipal Health [#121](https://github.com/BetterPalo/BetterPalo/issues/121).
Aim for 50 verified guides.
Count individual guides separately from covered Charter transactions.

- Reconcile published IDs with the Charter inventory before selecting new work.
  Consider health, employment, agriculture, permit renewals, public markets,
  disaster and burial assistance, civil registry corrections, construction
  and documented education assistance.
- Require an independent page-by-page check of requirements, fees, steps,
  processing times, office and citations. Keep online BPLS claims unpublished
  until [#85](https://github.com/BetterPalo/BetterPalo/issues/85) verifies
  the end-to-end route.
- Link related published tasks by stable ID, such as marriage licensing and
  registration. Reject self-links and duplicates. Hide unavailable destinations.
- Render a printable checklist from existing requirements, including conditions
  and copy counts. Share the canonical guide URL without personal data or
  checked state. Test cancellation, copy fallback and print with long lists.
- Schedule an annual Charter comparison in the maintenance plan. Publish
  changed facts, effective dates and citations on /changelog/. Use /updates/
  for broader notices with owners and expiry dates.

## Language review

For [#59](https://github.com/BetterPalo/BetterPalo/issues/59), track Filipino
review per guide and source revision. Have a fluent reviewer compare quantities,
exceptions, fees and steps. Remove the pending notice only for reviewed text.
When the source changes, flag affected translations and show the current
source with a visible language notice. Test search, print and language switching
for reviewed, untranslated and stale translations.

## Resource pages

Reuse verified records across these pages. Publish each when its main question
has a supported answer. Check all external links and identify the publisher.

| Route | Acceptance example |
| --- | --- |
| /faq/ | Each answer cites a guide or official source and links to the next step |
| /documents/ | Each form identifies its issuer, edition, format and related service |
| /sources/ | Explain source levels, verification dates and correction handling |
| /business/ | Separate new permits from renewals and identify external agencies |
| /health/ and /facilities/ | Filter facilities by service and link to verified locations |
| /education/ | Distinguish schools from offices handling assistance |
| /transportation/ | Show dated, sourced routes and omit unconfirmed fares |
| /disaster-preparedness/ | Identify the issuing authority and review date for guidance |
| /tourism/ | Record rights, credit, alt text and optimized sizes for each photo |

Use [#31](https://github.com/BetterPalo/BetterPalo/issues/31) for official
resources and [#64](https://github.com/BetterPalo/BetterPalo/issues/64) for
tourism photography.

## Offline reading

Follow [ADR 0018](../decisions/0018-offline-reading.md). Cache only visited
pages and their essential assets. Use network first, limit to 30 pages and
30 days, evict oldest first and show the saved date with a stale-fee warning
on fallback. Keep registration and worker under 5 KB compressed. Exclude map
tiles. Test first visit, offline revisit, expiry, eviction, reconnect with a
changed fee, registration disabled and worker removal with cache cleanup.
