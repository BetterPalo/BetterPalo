---
title: v2 release readiness
description: Source checks, phone testing, emergency contacts and privacy disclosures.
---

Apply the [shared checks](index.md#shared-acceptance-criteria). Track release
verification separately from the proposed new pages so each can ship independently.

## Civic records

- Recheck the publisher, Palo coverage, filters and period for COMPASS, COA,
  DILG and PhilGEPS. Record results in the [source register](../data-sources.md).
  Attempt a Palo audit download and a local filing. If either fails, describe
  the limitation and retain only the verified navigation instructions.
- For [#100](https://github.com/BetterPalo/BetterPalo/issues/100), test BetterGov
  and PlaceCheck against a known Palo record. Identify community publishers,
  underlying official sources and applicable dates. Omit unconfirmed claims.
- Verify the council archive publisher before linking the full archive.
  Preserve individual scans, official titles, document types, numbers and
  session dates. State the scope of the starter set. Test duplicate numbers
  across series, broken originals and record-specific correction links.

## Release evidence

On the actual release candidate, record commit, device, browser, language and
result for each scenario in the [launch log](../launch/readiness.md).

1. Find a guide through search, follow its citation and print a readable sheet.
2. Find a published council record by number and open its original. Check the
   empty state separately using fixtures.
3. Follow each transparency route and distinguish a search portal from a
   confirmed Palo result. Repeat keyboard checks on desktop and tap checks
   on a physical phone.
4. Check deployed routes, sitemap and monitoring. Reconcile PRODUCT.md,
   the roadmap and the source register with what actually shipped.

## Hotline directory

Build /hotlines/ from the same verified collection as the homepage. Provide
agency, purpose, readable number, tap-to-call link, source and date checked.
Preserve the homepage shortcut. Test number normalization, missing numbers,
excluded records and keyboard operation. Hide empty groups and never invent a
fallback number.

## Privacy

Link /privacy/ from the footer. Inventory hosting, logs, search, analytics,
correction links, local storage and third-party requests against the deployed
configuration. State what is sent, when, to whom, known retention and how to
contact maintainers. Verify the text against browser network and storage
observations. Recheck before enabling maps or offline reading.
