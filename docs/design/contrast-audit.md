---
title: Contrast audit
---

A WCAG 2.1 AA contrast check of selected White Portal color pairs (#5).
The ratios compare colors from `src/styles/global.css`. Use a browser to
check the actual adjacent colors when a control has a transparent background
or appears over artwork.

Ratios checked on 2026-12-08 with the WCAG 2.1 relative luminance formula.
Recheck the affected pairings when a token or surface changes.

## Thresholds

- Body text (under 18.66 px bold or 24 px regular): at least 4.5:1.
- Large text: at least 3:1.
- Focus rings and other non-text UI: at least 3:1 against what they sit on.

## Results

The listed text pairings pass. The default focus ring needs a stronger color
where it sits against wash.

| Pairing | Where | Foreground | Background | Ratio | Needs | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Notice bar body | Every page, top strip | `#b4b4b0` stone | `#0a0a0a` ink | 9.52 | 4.5 | Pass |
| Notice bar "Unofficial." | Every page | `#fcd116` sun | `#0a0a0a` ink | 13.45 | 4.5 | Pass |
| Notice bar report link | Every page | `#ffffff` paper | `#0a0a0a` ink | 19.80 | 4.5 | Pass |
| Search placeholder | Home and search forms | `#6b6b66` | `#f4f7fc` wash | 4.99 | 4.5 | Pass |
| Placeholder on dark fields | Ink section role | `#9a9a94` | `#161718` ink-raised | 6.35 | 4.5 | Pass |
| Body text | Everywhere | `#0a0a0a` ink | `#ffffff` paper | 19.80 | 4.5 | Pass |
| Muted text | Leads, sources, dates | `#5a5a58` muted | `#ffffff` paper | 6.91 | 4.5 | Pass |
| Muted text on wash | Wash bands | `#5a5a58` muted | `#f4f7fc` wash | 6.44 | 4.5 | Pass |
| Links and accents | Everywhere | `#0038a8` flag | `#ffffff` paper | 9.85 | 4.5 | Pass |
| Links on wash | Wash bands | `#0038a8` flag | `#f4f7fc` wash | 9.18 | 4.5 | Pass |
| Chip text | "Popular:" chips | `#00226e` flag-deep | `#e8f1ff` mist | 12.69 | 4.5 | Pass |
| White on blue panels | Place panel, featured tile, first hotline, sources panel | `#ffffff` paper | `#0038a8` flag | 9.85 | 4.5 | Pass |
| Secondary text on blue | Same panels | `#dbe6ff` sky-ink | `#0038a8` flag | 7.87 | 4.5 | Pass |
| Sun on blue | Icons and figures on blue panels | `#fcd116` sun | `#0038a8` flag | 6.70 | 4.5 | Pass |
| Nav text | Header | `#ffffff` paper | `#00226e` flag-deep | 14.44 | 4.5 | Pass |
| Nav links at rest (82% white) | Header | blended `#d1d7e5` | `#00226e` flag-deep | 10.02 | 4.5 | Pass |
| Place name in nav | Header | `#fcd116` sun | `#00226e` flag-deep | 9.82 | 3 (large) | Pass |
| Text on yellow | Sun buttons, skip link | `#0a0a0a` ink | `#fcd116` sun | 13.45 | 4.5 | Pass |
| Text on light yellow | Button hover, search highlight | `#0a0a0a` ink | `#ffe066` sun-light | 15.18 | 4.5 | Pass |
| Bright accent on ink | `inv` bands, footer tagline | `#0096ff` flag-bright | `#0a0a0a` ink | 6.42 | 4.5 | Pass |
| Footer text | Footer | `#b4b4b0` stone | `#0a0a0a` ink | 9.52 | 4.5 | Pass |
| Text on bright fills | `on-accent` in `inv` bands | `#0a0a0a` ink | `#0096ff` flag-bright | 6.42 | 4.5 | Pass |
| Text on yellow fills | `on-accent` in `inv-flag` bands | `#00226e` flag-deep | `#fcd116` sun | 9.82 | 4.5 | Pass |
| Focus ring on paper | Default outline against paper | `#0096ff` flag-bright | `#ffffff` paper | 3.09 | 3 (non-text) | Pass |
| Focus ring on wash | Default outline against wash | `#0096ff` flag-bright | `#f4f7fc` wash | 2.87 | 3 (non-text) | Fail |
| Focus ring on flag blue | Default outline against blue | `#0096ff` flag-bright | `#0038a8` flag | 3.19 | 3 (non-text) | Pass |
| Focus ring on the nav | Header controls | `#0096ff` flag-bright | `#00226e` flag-deep | 4.68 | 3 (non-text) | Pass |

## Pairings that are not allowed

- White text on `flag-bright` is 3.09:1. That passes only for large text, so the
  design system bans it outright (the Ink-On-Bright Rule).
- Gray text on a blue panel. Use `sky-ink` instead.

## Not covered

- Text over the low-opacity sun art. The art sits at 6 to 20 percent opacity
  behind panels, and the text pairings above are measured against the panel
  color. A reviewer should confirm by eye that no text crosses the densest rays.
- The tourism photos (#64), once there are any.

## Sign-off

The design (`@jaimedesu`) and second-reviewer (`@khalmahi`) sign-offs on #5 are
still open. This audit is the evidence for them.
