# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 (static output), TypeScript, Tailwind CSS v4, Pagefind search,
hosted on Cloudflare Workers static assets. System font stack for body text;
one self-hosted display font (Inter Tight 800, Latin subset) for headlines.
See `docs/decisions/0010-technology-stack-and-hosting.md` and
`docs/decisions/0013-display-web-font.md`. Visual system: `docs/design/DESIGN.md` (full) and
`DESIGN.md` (its compact map for design agents).

## Users

Residents of Palo, Leyte, plus students, researchers, and LGU staff, who need
an answer on a phone. Many are on a slow connection or a mid-range phone, and
some read in Filipino. They come with one job: find out where to go, what to
bring, how much it costs, and how long it takes for a municipal service.

## Product Purpose

BetterPalo is a community-run, unofficial service-guide portal for the
Municipality of Palo. It makes Palo's government information and public
services easier to find, understand, and verify. It complements official
channels (the LGU website, COMPASS); it does not replace them. Success: a
resident finishes their errand without a wasted trip, and can check every fact
against the official source.

## Positioning

Every guide is cited to an official source (the Palo Citizen's Charter 2026,
2nd Edition) with an edition date and a last-verified date, reachable in two
clicks. A Facebook post cannot be a verified, dated, searchable service page.
Nothing is published without passing the verified-only gate.

## Operating Context

The [December 12, 2026 release](docs/specs/implementation.md) is live.
The [roadmap](docs/roadmap.md) separates remaining checks from proposed work.
The first two batches cover 22 of 112 external Charter entries with 22 guides.
The next target is 50 independently checked guides. Track the two counts
separately in the [guide inventory](docs/research/next-guide-batch.md).

- The portal includes service guides, printable checklists, office and
  barangay profiles, hotlines, population statistics and a map. Residents
  can reopen visited guides offline and see when a copy was saved.
- The civic indexes cover two measures from one council session and one
  historical procurement notice. Each index explains coverage and links to original sources.
- English and Filipino pages share templates. Guide translations require a
  current review. Until then the source text stays in English with a notice.
- An "unofficial" banner and a "report a wrong detail" link appear on every
  page.
- Part of the BetterGov.ph / BetterLGU community of civic portals (for
  example BetterSolano.org); listed in the BetterLGU directory.

## Capabilities and Constraints

- Publishes information only: no payments, applications, accounts, or acting
  as an official channel.
- Full budget and project indexes need verified records. Waray needs a
  fluent reviewer. Citizen submissions and a CMS remain outside scope.
- Hotlines and office phone numbers are published with their source and date
  when they come from an official (level 1 to 3) source. From any other source
  they stay unpublished until confirmed by a call. BPLS online claims stay
  unpublished until confirmed.
- No placeholders (`TBD`, `TODO`); a missing page is better than a wrong one.
- Untranslated pages are marked `translation-pending`.

## Brand Commitments

- Name: BetterPalo (domain betterpalo.org, not yet registered; currently
  served at betterpalo.betterpalogov.workers.dev).
- Visual kinship with the BetterGov.ph family: Philippine-flag blue palette,
  as used by bettersolano.org, about.bettergov.ph, and the BetterGov
  transparency portal (user request, 2026-11-12).
- Nonpartisan: no office ratings, no credit-claiming, no photos in v1.

## Evidence on Hand

- Palo Citizen's Charter 2026 (2nd Edition): 112 external services across 20
  offices; see `docs/research/citizens-charter-2026-inventory.md`.
- PSA 2024 Census: population 80,291 (reference date July 1, 2024).
- 33 barangays.
- No testimonials, usage numbers, or LGU endorsement exist; do not invent them.

## Product Principles

- Accuracy first: a missing page beats a wrong one.
- Cite the source: every fact two clicks from its official document.
- Plain language for a reader in a hurry.
- Mobile first, low bandwidth.
- Open and community-built; anyone can contribute.

## Accessibility & Inclusion

WCAG 2.1 AA is the floor. English and Filipino from day one. Works on
low-end phones and slow connections.
