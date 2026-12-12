---
title: "0018: Offline reading for guides already opened"
---

- Status: Accepted (2026-12-06)
- Date: 2026-12-06
- Approval: @Zyxavy approved on 2026-12-06.
- Issue: [#93](https://github.com/betterpalo/betterpalo/issues/93)

## Context

Residents read guides on the way to the municipal hall and in the queue, where
the signal is often weak. Today a guide they opened an hour ago fails to load
again without a connection. The site is static HTML with almost no JavaScript
([ADR 0010](0010-technology-stack-and-hosting.md)), and it has no service worker.

The risk is stale facts. A cached guide could show an old fee or step after the
guide has changed, and a resident would not know.

## Decision

Add one small service worker, after v1 ships (M5+), with these rules:

- **What is cached:** only pages the visitor has already opened, plus the
  stylesheet, the display font, and the icons those pages use. Nothing is
  pre-cached, so the first visit costs nothing extra.
- **Strategy:** network first. Online, the visitor always gets the live page.
  The cache is used only when the network fails.
- **Stale data:** an offline page shows a notice at the top: "You are offline.
  This copy was saved on [date]. Fees and steps may have changed." The date is
  when the page was cached.
- **Limits:** at most 30 pages, oldest dropped first, and nothing older than 30
  days.
- **JavaScript budget:** the registration script and the worker together stay
  under 5 KB compressed, inside ADR 0010's 50 KB content-page target.
- **Off switch:** a build flag turns registration off. Shipping a worker that
  unregisters itself and clears its caches removes it from every visitor.
- **No install prompt.** The web manifest added for the site icon stays as it
  is; BetterPalo is not promoted as an installable app.

Set `OFFLINE_GUIDES=false` at build time to omit registration. To remove an
installed worker, build with `OFFLINE_GUIDES=remove` and serve the resulting
`/guide-worker.js` at the same address. Browsers clear the guide caches and
unregister when they receive the update.

## Consequences

- A guide opened once stays readable in a queue with no signal, with an honest
  date on it.
- Offline pages can be out of date. The notice and the 30-day limit keep that
  visible and bounded.
- A service worker is a new kind of code to test: an e2e test must cover
  offline load, the notice, and the off switch.

## Alternatives

- **Do nothing:** residents can save a guide as PDF with the print button, which
  already works offline. That is kept, but most people will not think to do it.
- **Cache first:** faster, but it would show stale guides even when the network
  works. Rejected for a site whose value is accuracy.
- **Pre-cache every guide:** too heavy for a slow connection and a full phone.
