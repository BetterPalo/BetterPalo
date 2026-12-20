---
title: Release checks and soft launch record
---

## December 12, 2026 deployment

[PR #107](https://github.com/BetterPalo/BetterPalo/pull/107) deployed revision
`066c704` to [production](https://betterpalo.betterpalogov.workers.dev/).
The [CI/CD run](https://github.com/BetterPalo/BetterPalo/actions/runs/48970954978)
passed build, quality, audit, browser tests, Lighthouse, deployment and the
production check. The [December 16 monitor](https://github.com/BetterPalo/BetterPalo/actions/runs/49749448779)
passed. The interval between checks remains under review in [#11](https://github.com/BetterPalo/BetterPalo/issues/11).

### Evidence still needed

- [#113](https://github.com/BetterPalo/BetterPalo/issues/113) Follow the [phone and desktop checklist](phone-test.md) in both
  languages. Add a row per run below and link any follow-up defects.
- [#111](https://github.com/BetterPalo/BetterPalo/issues/111) Verify expiry, eviction and removal on a disposable test origin.
- [#115](https://github.com/BetterPalo/BetterPalo/issues/115) Check actual hosting settings, browser storage and map requests
  against the published privacy pages. Share only sanitized findings.

| Date and revision | Device, OS and browser | Language | Tasks and results | Evidence or defects |
| --- | --- | --- | --- | --- |
| Pending | Physical phone | EN and FIL | No result recorded | [#113](https://github.com/BetterPalo/BetterPalo/issues/113) |
| Pending | Desktop with keyboard | EN and FIL | No result recorded | [#113](https://github.com/BetterPalo/BetterPalo/issues/113) |

## Original soft launch

Status of the [GitHub launch tracker](https://github.com/BetterPalo/BetterPalo/issues/57)
as of 2026-12-08. All remaining required checks have passed.

| Gate | Issue | State |
| --- | --- | --- |
| Three pilot guides verified and live | #26, #27, #28 | Done (#86) |
| Guide page and printable sheet | #33 | Done |
| Search | [#34](https://github.com/BetterPalo/BetterPalo/issues/34) | Done. Pagefind search merged in #99. |
| Checked on a real mid-range phone | [#60](https://github.com/BetterPalo/BetterPalo/issues/60) | Passed. |

The Filipino review stays open for later. See the
[review checklist](filipino-review.md) and [#59](https://github.com/BetterPalo/BetterPalo/issues/59).
The resident usability session and the announcement plan were dropped.
See [#58](https://github.com/BetterPalo/BetterPalo/issues/58) and
[#61](https://github.com/BetterPalo/BetterPalo/issues/61).

Not needed for the soft launch: the domain (#12), tourism photos (#64), and
the BPLS online test (#85).
