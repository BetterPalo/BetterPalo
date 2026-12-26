---
title: Production privacy check
---

## Browser observations on December 26, 2026

The test used a fresh T3 incognito tab at 1280 by 800 on the
[production site](https://betterpalo.betterpalogov.workers.dev/). The browser
reported Chrome 158 on Linux x86-64. The latest successful [production deployment](https://github.com/BetterPalo/BetterPalo/actions/runs/50596153616)
was `828b058` on December 20 at 07:29:40 UTC. The browser did not report a
revision. The test compared the [English](https://betterpalo.betterpalogov.workers.dev/privacy/)
and [Filipino](https://betterpalo.betterpalogov.workers.dev/fil/privacy/)
privacy notices with requests and storage during one visit.

| Action | Observed requests and storage | Comparison with both notices |
| --- | --- | --- |
| Open the English homepage and type a public guide title | The page requested files only from the production site. Before submission, the browser showed no Pagefind resources, service worker or Cache Storage entries. | No requests to advertising or analytics domains appeared. |
| Submit `birth registration` in each language | Both search URLs included `?q=birth+registration`. Pagefind loaded from the production origin. Its script and worker requests began 225 and 1,512 ms after English navigation and 427 and 741 ms after Filipino navigation. | Both notices warn that the host receives the search URL. |
| Open the timely birth registration guide and switch to Filipino | The browser registered a worker at the site root. Cache Storage held one English page, then both language versions in `betterpalo-guide-pages-v1`. The `betterpalo-guide-assets-v1` cache held four display files. | Both notices describe offline copies. Opening a guide saved it without a prompt. This visit did not test the 30-page or 30-day limits. |
| Open each map, then press Enter on the interactive map button | Before activation, the page reported only the production origin. The first request to `https://tile.openstreetmap.org` began 1,340 ms after activation in English and 7 ms after activation in Filipino. The second visit used the same tab. | Both notices mention an external map provider. No location prompt appeared. |

At each check, the browser showed no script-readable cookies,
local storage keys, session storage keys or IndexedDB databases. The browser
reported no other resource origins during the search, guide and map checks.
The Resource Timing and storage checks cannot rule out HTTP-only cookies,
requests outside the page timeline, server-side analytics or hosting logs.

## Hosting and disclosure checks on December 26

Separate HTTP requests returned 200 for the English homepage and both
language versions of the privacy page, birth registration search, timely
birth registration guide and map. None of the nine responses set a cookie.
Their HTML contained no Cloudflare Insights script, `data-cf-beacon` or
`/cdn-cgi/rum` marker.

All nine responses included `NEL` and `Report-To` headers for group
`cf-nel` and host `a.nel.cloudflare.com`. The policy set `success_fraction` to zero
and `max_age` to 604,800 seconds, or seven days.
[Cloudflare's Network Error Logging documentation](https://developers.cloudflare.com/network-error-logging/)
shows how browsers can report a failed request, including the URL and
error details. The headers do not show whether a browser sent a report or
how long Cloudflare keeps reports.

The two production notices omitted network error reporting. Both described
30 days of storage. The [guide worker](../../src/workers/guide-worker.js)
refuses an expired copy offline and checks for stale entries when saving
a guide. An expired copy can remain on an idle device after 30 days. The
[local notice changes](../../src/components/pages/Privacy.astro) describe
automatic saving, expiry and error reports in both languages. They also
name OpenStreetMap and explain when GitHub receives correction details.
In both languages, the production correction links included the guide
title, page address and source URL. The test stopped before submission. Recheck both notices after deployment.

## Maintainer review still needed

The [deployment configuration](../../wrangler.jsonc) specifies static
assets and no application logging settings. No authorized Cloudflare dashboard
or API session was available. Public responses and repository files cannot
confirm account settings. Keep [#115](https://github.com/BetterPalo/BetterPalo/issues/115)
open until a maintainer checks the production account.

- Check which request logs, error reports and exports are active. For each,
  record the fields retained, whether they include search query strings,
  who can read them by role, and how long each destination keeps them.
- Check Web Analytics separately, including automatic script injection,
  data collected, retention and reader roles. Record the decision in
  [#11](https://github.com/BetterPalo/BetterPalo/issues/11). Keep activation
  on hold under the [monitoring guide](../maintainers.md#cloudflare-web-analytics).
- Compare the settings with both deployed notices. Correct any remaining
  discrepancy before sign-off. Omit account identifiers, credentials,
  report endpoint parameters and visitor data from the summary.
