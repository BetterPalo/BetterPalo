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

## December 26, 2026 release checks

The latest successful [production deployment](https://github.com/BetterPalo/BetterPalo/actions/runs/50596153616)
on December 20 used `828b058`. The homepage headers and metadata gave no
commit, so the exact revision served during the checks remains unconfirmed.

### Phone and desktop checks

[Issue #113](https://github.com/BetterPalo/BetterPalo/issues/113) remains open.
All three rows cover English and Filipino.

| Test | Result | Still needed |
| --- | --- | --- |
| [Desktop, Chrome 158 on Linux](phone-test.md#production-tasks) | Search, language switching, keyboard automation, map activation and the council lookup passed. | Repeat the keyboard path manually. |
| [Print and fallback, Chromium 158 on Debian 13](phone-test.md#print-rendering-and-qr-destinations) | The guide and map worked without JavaScript. Both A4 PDFs showed the four answers. The QR codes decoded to the correct guide URLs. | Check native print preview and scan the printed QR codes with a camera. |
| [Physical phone](phone-test.md#outstanding-device-checks) | No results yet for this release. | Run the full checklist on mobile data. |

The [transparency checks](phone-test.md#transparency-destinations) reached
the Palo budget snapshot and bid 11436802. A security check blocked the
Commission on Audit archive. The Full Disclosure Policy page showed a server
warning and did not confirm a Palo filing.

### Privacy and offline guides

The [production privacy check](privacy-check.md) for
[#115](https://github.com/BetterPalo/BetterPalo/issues/115) covered browser
storage, search, maps and Cloudflare error reporting headers. Recheck both
privacy notices after deployment. A maintainer must confirm which logs are
active, how long the host keeps them, who has access and whether Web Analytics
is on before the [analytics decision](https://github.com/BetterPalo/BetterPalo/issues/11).

On December 20, 2026, the [Chromium tests added in PR #124](https://github.com/BetterPalo/BetterPalo/pull/124)
confirmed offline guide eviction, expiry and removal on a disposable origin
for [#111](https://github.com/BetterPalo/BetterPalo/issues/111).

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
