---
title: BetterPalo roadmap
description: The December 2026 deployment, outstanding release checks and proposed work.
---

[PR #107](https://github.com/BetterPalo/BetterPalo/pull/107) deployed on
December 12, 2026. The [implementation record](specs/implementation.md)
lists what residents can use. The [launch log](launch/readiness.md)
separates automated results from outstanding manual checks.

Follow [#105](https://github.com/BetterPalo/BetterPalo/issues/105) for progress and [#104](https://github.com/BetterPalo/BetterPalo/issues/104) for decisions about the remaining
[release proposals](specs/index.md). The order below reflects current
priorities. Later proposals have no committed dates.

## v2 release checklist

Start with release verification. Source research and guide drafting can
proceed in parallel. See the [M5+ milestone](https://github.com/BetterPalo/BetterPalo/milestone/7)
and [review assignments](team.md).

| Check | Evidence still needed |
| --- | --- |
| [#113](https://github.com/BetterPalo/BetterPalo/issues/113) Phone and desktop | English and Filipino lookup, print, QR, source links, keyboard navigation, map fallback and sitemap on the deployed revision |
| [#111](https://github.com/BetterPalo/BetterPalo/issues/111) Offline reading | Browser evidence for expiry, eviction and worker removal on a test origin |
| [#115](https://github.com/BetterPalo/BetterPalo/issues/115) Privacy | Compare hosting logs, retention, analytics and external requests with both privacy pages |
| [#11](https://github.com/BetterPalo/BetterPalo/issues/11) Monitoring | Explain gaps between scheduled runs and resolve the analytics decision |
| [#5](https://github.com/BetterPalo/BetterPalo/issues/5) Design review | Document WCAG contrast checks and reviewer sign-offs |
| [#110](https://github.com/BetterPalo/BetterPalo/issues/110) Documentation | Reconcile project and launch notes with the deployed release |

The original phone check passed for [#57](https://github.com/BetterPalo/BetterPalo/issues/57). Record fresh results using the
[device checklist](launch/phone-test.md). The [domain switch](launch/domain-switch.md)
in [#12](https://github.com/BetterPalo/BetterPalo/issues/12) can proceed separately when the domain is ready.

### 1. Publish a transparency links guide

- [x] **Confirm two Palo results.** The [source register](data-sources.md#civic-records)
  records the FY 2026 COMPASS snapshot and PhilGEPS notice 11436802.
- [ ] **Open the two outstanding documents.** Find a downloadable Palo COA
  report and an actual DILG filing. Record the year, quarter, filters and any
  access limits in [#109](https://github.com/BetterPalo/BetterPalo/issues/109).
  The [source checks](research/transparency-sources.md) explain the earlier
  download and portal failures.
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
- [ ] **Confirm the archive publisher before linking the full archive.** See [#108](https://github.com/BetterPalo/BetterPalo/issues/108). Keep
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

### 3. Expand council and procurement coverage

- [ ] Verify a second session and its measures in [#116](https://github.com/BetterPalo/BetterPalo/issues/116). Record the original
  minutes, series and dates. Check correction links and export eligibility.
- [ ] Match an award to a published bid in [#120](https://github.com/BetterPalo/BetterPalo/issues/120). The current PhilGEPS notice
  shows an awarded status. Award details need their own evidence.

## Resident services and maintenance

The ten guides completed in [#96](https://github.com/BetterPalo/BetterPalo/issues/96) brought coverage to 22 guides covering 22
of 112 external Charter entries. The target is 50 independently checked
guides. Count guides and Charter entries separately. Follow the
[shortlist](research/next-guide-batch.md) and [verification rules](decisions/0017-verification-by-data-risk.md).

- [ ] Start with Civil Registrar [#114](https://github.com/BetterPalo/BetterPalo/issues/114), Social Welfare [#117](https://github.com/BetterPalo/BetterPalo/issues/117) and Municipal
  Health [#121](https://github.com/BetterPalo/BetterPalo/issues/121). Next candidates include employment, agriculture, market,
  engineering and disaster preparedness services.
- [ ] Compare published guides with the next Charter edition or in November
  2027, whichever comes first ([#118](https://github.com/BetterPalo/BetterPalo/issues/118)). Repeat each November and when editions
  change. Record changed facts, effective dates and citations in `/changelog/`.
- [ ] Verify the 12 remaining official resource links in [#31](https://github.com/BetterPalo/BetterPalo/issues/31). Three of 15
  are verified. Keep online permit claims limited to tested steps ([#85](https://github.com/BetterPalo/BetterPalo/issues/85)).
- [ ] Resume Filipino review with a fluent reader in [#59](https://github.com/BetterPalo/BetterPalo/issues/59). Collect licensed
  tourism images and credits in [#64](https://github.com/BetterPalo/BetterPalo/issues/64).

## Explore Palo and later proposals

Start with [#112](https://github.com/BetterPalo/BetterPalo/issues/112) for one office, health facility and barangay hall. Verify
public access details and coordinates before adding pins. The [map](specs/explore-palo.md)
uses 2018 boundaries separately from 2024 census figures.

Before expanding facilities, education, transport, evacuation information,
history, events, budgets or project records, identify official sources,
reuse terms, coverage, a maintainer and a withdrawal process. Public notices
need an owner and expiry date. See the [civic proposal](specs/civic-information.md).

Waray remains deferred pending a scope decision and fluent review. A reporting
API, citizen submissions, live integrations and spending dashboards each need
a separate decision. See the [phased roadmap](decisions/0005-positioning-and-phased-roadmap.md).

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
