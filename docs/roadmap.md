---
title: BetterPalo roadmap and TODOs
description: The pre-v2 cleanup, v2 release checklist, and follow-up work for BetterPalo.
---

The next release adds a **municipal ordinance and resolution index** and a
**guide to official spending and procurement sources**. Waray is deferred to a
later release. The [scope decision](decisions/0015-wider-scope.md) and
[static-site architecture](architecture.md) guide this checklist. Existing
work stays under its linked GitHub issue.

Finish the browser and accessibility checks while verifying the legislation and
transparency sources. The transparency guide is the smallest feature to ship
once its links are verified. Build the legislation index around a verified
starter set.

## Before v2

- [x] **Fix the Resources accessibility checks in English and Filipino.**
  Give the duplicate landmarks distinct, useful names and rerun axe on the
  production and sample builds.
- [x] **Fix the home-page browser test timeouts.** Make the dark-device tests
  wait for the page state they assert. Run the visual assertions with reduced
  motion and keep a separate, bounded check of the hero sun's motion behavior.
- [x] **Make local quality checks match CI.** Exclude ignored agent tooling
  from the lint commands that scan the repository so local installations of
  design skills leave the project checks usable.
- [x] **Check the current deployment and monitoring.** The live-site smoke
  test and the latest monitor run passed. Ongoing site-health work stays under
  [#11](https://github.com/BetterPalo/BetterPalo/issues/11). The
  [soft-launch checklist](launch/readiness.md) records the earlier real-phone pass.

## v2 release checklist

The [M5+ milestone](https://github.com/BetterPalo/BetterPalo/milestone/7) is the
release tracker for legislation and transparency. The [team roster](team.md)
lists the first reviewers for source verification and frontend work.

### 1. Publish a transparency links guide

- [ ] **Verify four official routes.** Confirm the publisher and what a resident
  can find at each destination. Try Palo, Leyte with a known year or quarter,
  and record where a stable local link works and where the portal requires a
  manual search. Recheck the COMPASS links already recorded under
  [source checks](data-sources.md#link-checks), including whether the Palo
  snapshot actually shows data. See the
  [transparency source checks](research/transparency-sources.md) for results
  and follow-ups. The December 9 recheck reached COMPASS, PhilGEPS, and
  the DILG policy overview. Access to a Palo audit download and a public
  financial filing remains open.
- [x] **Build the page around resident questions.** Give each source a short
  description and a verified route for budget and spending, audit reports,
  local disclosures, or bid and award notices. Show the publisher, the date
  checked, and the filters to use when a shareable Palo URL is unavailable.
  Distinguish links to national portals from confirmed Palo results.
  [COA annual audits](https://www.coa.gov.ph/reports/annual-audit-reports/),
  [DILG Full Disclosure Policy](https://sites.google.com/dilg.gov.ph/kauswagan-elibrary/fdp),
  [PhilGEPS public search help](https://notices.philgeps.gov.ph/GEPS/helppages/public/helppagecontent.htm)
  The English and Filipino routes pass browser checks. The page links to DILG's
  policy guide while the filing portal is unavailable from this connection.
- [ ] **Keep community tools clearly identified.** Use
  [#100](https://github.com/BetterPalo/BetterPalo/issues/100) to verify Palo
  coverage in the BetterGov audits explorer and PlaceCheck. Where a Palo link
  is useful, label it as a community resource and identify the official
  underlying source. Verify the source and applicable date before linking to
  property values from any service guide. The
  [community source checks](research/transparency-sources.md#community-references)
  now identify the BetterGov Palo dossier and the PlaceCheck dataset entry.

### 2. Publish a municipal legislation index

- [x] **Prepare a starter set for verification.** The draft entries match the
  title, number, session date, and type on the September 22, 2026 council
  minutes.
  [Palo record checks](data-sources.md#municipal-legislation)
- [ ] **Confirm the archive publisher before linking the full archive.** Keep
  checking the broader Palo ordinances and resolutions listings. The starter
  dataset cites Palo council scans in a provincial agenda packet hosted on a
  board member’s domain.
  [Palo ordinances](https://palosb.com/official_website/Ordinances/index),
  [Palo resolutions](https://palosb.com/official_website/Resolutions/index)
- [x] **Build the static index.** Include type, number,
  official title, the date as identified in the source, and a link to the
  original. Keep retrieval and verification details with each record. Group by
  document type and year, explain what the index covers, and give readers a
  way to find a title or number. The sample build verifies both languages
  and preserves source links with JavaScript disabled.
- [x] **Verify the starter records for publication.** Zyxavy approved both
  records on December 9, 2026. The source register links a council archive
  copy that corroborates both entries in the agenda packet.
- [x] **Test corrections and maintenance.** Check duplicate numbers across
  types or series, missing originals, keyboard and narrow-screen navigation,
  and that the correction link identifies the record. Use the
  [source review rules](data-sources.md#rules) to keep the index and transparency
  links current.

### Release checks

- [x] Verify English and Filipino entry points for the new public pages and
  link them from the relevant navigation and sitemap. Keep official titles as
  written and label source text in another language. The deployed site passed
  the entry-point and sitemap checks on December 9, 2026.
- [ ] Recheck the new paths on a phone and desktop with keyboard navigation.
  Test original links, missing-source states, and the current guide lookup and
  print flows. Chromium passed navigation, missing-record, guide lookup, and
  print checks at 360px and 1280px in both languages. Repeat the checks on a
  phone against the release with the verified starter records.
  Follow the [page review checklist](page-review-checklist.md).
- [x] Run the normal build, type checks, unit tests, and browser and
  accessibility checks against the release preview. These checks and the
  production deployment passed in [CI](https://github.com/BetterPalo/BetterPalo/actions/runs/48283545383).

## Continue alongside v2

- [ ] **Expand the service guides.** Follow the existing
  [next-batch shortlist](research/next-guide-batch.md) under
  [#96](https://github.com/BetterPalo/BetterPalo/issues/96).
  Zyxavy reviewed and approved the ten guides on December 9, 2026.
  Link related tasks as both guides become available, such as a marriage
  license and marriage registration. Keep the second-check requirement.
- [ ] **Keep the v1.1 maintenance work moving.** Add barangay profiles and
  contacts as verified sources become available. Add a public change log for
  changed guide facts and an annual Charter review reminder.
- [ ] **Keep deferred work on its existing issues.** Filipino review
  [#59](https://github.com/BetterPalo/BetterPalo/issues/59) remains deferred.
  [Official resources #31](https://github.com/BetterPalo/BetterPalo/issues/31),
  [custom domain #12](https://github.com/BetterPalo/BetterPalo/issues/12),
  [tourism photos #64](https://github.com/BetterPalo/BetterPalo/issues/64), and
  [BPLS verification #85](https://github.com/BetterPalo/BetterPalo/issues/85)
  can proceed when their sources or prerequisites are ready.

## After the core v2 release

- [ ] **Revisit Waray when it is scheduled.** Decide on translation scope and
  fluent review when this work resumes. The earlier pilot is deferred and is
  outside the v2 release checklist.
  [Original Waray pilot decision](decisions/0009-additions-from-november-2026-review.md)
- [ ] **Implement offline reading for guides already opened.** The decision
  in [#93](https://github.com/BetterPalo/BetterPalo/issues/93) is complete.
  Implementation still needs the network-first policy, a dated offline
  notice, cache limits, and an off switch tested end to end.
  [Offline reading decision](decisions/0018-offline-reading.md)
- [ ] **Revisit v3 with verified sources in hand.** The roadmap places project
  records, a barangay map, and a small reporting API in v3. Consider
  first-party spending dashboards, live data integrations, and citizen
  submissions as separate scope decisions.
  [Phased roadmap](decisions/0005-positioning-and-phased-roadmap.md)

## Peer portal references

- **BetterSolano** separates ordinances and resolutions, explains each
  document type, groups by year, and routes readers to the council. Use that
  structure for Palo's index and make the documents and coverage visible.
  [Ordinance framework](https://bettersolano.org/legislative/ordinance-framework),
  [resolution framework](https://bettersolano.org/legislative/resolution-framework)
- **BetterLB** puts legislation and public-finance links under Quick Access.
  Use that task-first navigation and keep BetterPalo's v2 transparency work
  focused on official links. The live BetterLB page had limited readable
  content in this review, so the comparison uses its indexed homepage and
  public repository. [BetterLB](https://betterlb.org/),
  [BetterLB repository](https://github.com/BetterLosBanos/betterlb)
