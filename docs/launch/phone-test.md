---
title: Phone and desktop release checks
---

Use [#113](https://github.com/BetterPalo/BetterPalo/issues/113) for the
[deployed site](https://betterpalo.betterpalogov.workers.dev/). The original
[#60](https://github.com/BetterPalo/BetterPalo/issues/60) phone pass covered v1.

## Record first

Note the date, deployed revision, device, OS, browser version, network and
language. Run the tasks in English and Filipino on a physical phone and with
a desktop keyboard. Report partial runs so another contributor can fill gaps.

## Tasks

1. Open the homepage. Find a hotline and check the dialer destination without
   placing a call. On desktop, check the telephone link.
2. Search for a birth registration guide. Switch languages and confirm the
   same guide opens. Check the language notice for untranslated text.
3. Read requirements and fees without zooming. Open the source, then preview
   the printed guide. Check that no steps are clipped across pages and that
   the printed QR code opens the same guide.
4. Find a council measure by number and open its original. Follow each
   transparency route and distinguish a portal from a confirmed Palo result.
5. Check the map and its fallback with JavaScript disabled. Confirm guide
   text and office links remain accessible. Restore JavaScript afterwards.
6. On desktop, check focus visibility, menu order, Escape and focus return.
   On a phone, check tap targets and use a screen reader to find the fees.
7. Check the sitemap for the new routes in both languages. Test missing
   records separately using fixtures and label those results as local.

## Report

Add results to the [launch log](readiness.md) and link them from
[#113](https://github.com/BetterPalo/BetterPalo/issues/113). Include the task,
expected and observed behavior, timing on mobile data and any reproducible
defects. Remove personal information from screenshots.

## Desktop results on December 26, 2026

[Issue #113](https://github.com/BetterPalo/BetterPalo/issues/113) remains
open for a physical phone test, a manual keyboard pass and native print
preview. The latest successful [production deployment](https://github.com/BetterPalo/BetterPalo/actions/runs/50596153616)
on December 20 used `828b058`. The homepage headers and metadata gave no
commit, so the exact revision served during the test remains unconfirmed.

| Test | Environment |
| --- | --- |
| English and Filipino desktop checks | T3 incognito tab, Chrome 158, Linux x86-64, 1280 by 800. Keyboard automation focused some fields and links directly. |
| Network | Chrome estimated `4g`. The connection type and mobile data timings remain unknown. |
| Print and JavaScript fallback | Headless Chromium 158.0.8127.18, Debian 13 under WSL2, 1280 by 800. Separate sessions loaded production with JavaScript off and closed after the test. |

T3 could not open the native print or JavaScript settings pages. It reported
`Invalid preview URL (unsupported-protocol: chrome:)`.

### Production tasks

1. **Hotlines.** All four numbers on both homepages matched their telephone
   links after removing separators. The disaster hotline linked to
   `tel:09100426565`. The test placed no calls.
2. **Search and language.** A search for `birth registration` returned seven
   results in English and five in Filipino. The first result in both lists
   opened the timely birth registration guide. Switching languages in either
   direction kept the same guide. The [Filipino notice](#visible-status-label)
   explained why the guide text was in English.
3. **Guide and source.** At default zoom, both guides showed the birth
   certificate requirement and free registration within 30 days of birth.
   Both linked to [Charter page 91](http://210.213.142.34/home/homepage_data/pdf_chart/20260512/20260512.pdf#page=91).
   Page 91 of the downloaded file contained the expected entry. The download
   and the saved copy shared the SHA-256 hash
   `1326073850f0aea8613e2d7008ac43aef726fc2f2a0675d4e69d854b69d57f24`.
   This check covered only the link and file identity.
4. **Council and transparency.** Searching both legislation pages for
   `2026-08` returned a link to [page 4 of the original minutes excerpt](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf#page=4).
   T3 could not display the PDF inline. A separate PDF reader showed
   Ordinance 2026-08 on barangay clearance fees on page 4. The
   [transparency checks](#transparency-destinations) covered all seven
   external links.
5. **Map and guide without JavaScript.** Both maps showed the destination
   list, office directory and barangay links. The browser made no external
   tile requests. Both guides showed requirements, fees and an office link.
   Both Civil Registrar pages returned HTTP 200 and showed contact details.
   With JavaScript on, the browser requested tiles only after
   [map activation](privacy-check.md).
6. **Keyboard.** On each homepage, Tab reached the skip link, correction
   link, site name, services link and government menu in that order. Each
   showed a solid 3-pixel focus outline. Enter opened the menu, Tab reached
   the offices link and Escape returned focus to the menu button.
7. **Sitemap.** Both localized sitemaps linked to all 19 routes in the
   sample. Each of the 38 localized URLs returned HTTP 200 to a HEAD request.
   The sample covered `barangays`, `business`, `changelog`, `council`,
   `documents`, `faq`, `health`, `legislation`, `map`, `open-data`, `privacy`,
   `procurement`, `resources`, `search`, `sitemap`, `sources`, `statistics`,
   `tourism` and `transparency`.

### Print rendering and QR destinations

Both A4 PDFs fit all four answers on page 1. Source details continued on
page 2 with the QR code. No text appeared clipped. The
[print layout](../../src/components/guide/GuideDetails.astro) omits the
detailed steps, so the test could not check how they break across pages.

The QR codes decoded to the same guide URLs opened during the search test in [English](https://betterpalo.betterpalogov.workers.dev/services/timely-birth-registration/)
and [Filipino](https://betterpalo.betterpalogov.workers.dev/fil/services/timely-birth-registration/).
Native print preview and a camera scan of the printed sheet remain untested.

### Transparency destinations

The [English](https://betterpalo.betterpalogov.workers.dev/transparency/)
and [Filipino](https://betterpalo.betterpalogov.workers.dev/fil/transparency/)
pages linked to the same seven external URLs. The test opened each one.
Both legislation links kept the selected language.

| Destination | Result |
| --- | --- |
| COMPASS snapshot and home | The snapshot showed Palo, Leyte for fiscal year 2026. The home link opened the national portal. |
| [Commission on Audit archive](https://www.coa.gov.ph/reports/annual-audit-reports/) | A security check appeared instead of the archive. Access to a Palo report remains unconfirmed. |
| [Full Disclosure Policy](https://sarangani.region12.dilg.gov.ph/program-and-projects/full-disclosure-policy/) | The Region 12 page showed a server warning above the policy. It did not confirm a Palo filing. |
| PhilGEPS opportunities, recent awards and bid 11436802 | The opportunities and awards links opened general searches. Bid 11436802 named the Municipality of Palo, Leyte as the buyer. |

### Visible status label

The [Filipino birth guide](https://betterpalo.betterpalogov.workers.dev/fil/services/timely-birth-registration/)
showed `translation-pending` before the Filipino explanation. The notice
appeared below the section links with JavaScript on and off, and on page 1
of the A4 PDF.

The [project charter](../charter.md) requires the marker.
[ADR 0010](../decisions/0010-technology-stack-and-hosting.md) requires a
visible notice in the reader's language. The [guide regression test](../../tests/e2e/guide.spec.ts)
checks the literal text. The [sitemap](../../src/components/pages/Sitemap.astro) uses the same
marker next to entries whose labels lack a translation.

### Local fixtures

All 15 local tests passed across four suites. They left production records
unchanged.

- The directory kept guides with missing or ambiguous offices in the list
  without assigning contacts or backlinks.
- Missing location references failed validation.
- An unverified ordinance without a source produced an empty export with no
  source-check date.

```sh
pnpm exec vitest run tests/unit/service-directory.test.ts tests/unit/explore.test.ts tests/unit/legislation-index.test.ts tests/unit/legislation-export.test.ts
```

### Outstanding device checks

On a physical phone, repeat the checklist in both languages. Time the tasks
on mobile data. Check tap targets and the dialer without placing a call.
Find the fees with a screen reader and scan the printed QR codes with the
camera.

On desktop, check native print preview and repeat the keyboard path manually
in both languages before closing the issue.
