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
