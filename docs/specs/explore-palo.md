---
title: Explore Palo
description: A lightweight landing-page locator, office profiles and barangay statistics.
---

A resident should be able to go from a guide to a verified destination and
directions on a phone. Apply the [shared checks](index.md#shared-acceptance-criteria).

## Location data

Add a locations collection and Zod schema alongside offices. Require stable ID,
name, category, address or verified directions, source, verification date,
reviewer and publication status. Store latitude and longitude together or
omit both. Validate ranges, check the point against the source and flag
unexpected positions for review. Never infer a building from a barangay center.

Reference a location ID from offices and facilities. Multiple offices may
share a building. Keep floor, room, hours, email, accessibility and parking
details optional and independently sourced. Resolve guide destinations through
the office directory. If a transaction uses a different counter, prefer its
verified destination. Omit directions on ambiguous matches.

Test duplicate IDs, dangling references, invalid coordinates, shared buildings,
missing pins and withdrawn locations. Build public map data only from eligible
records. Start with confirmed municipal service counters and health facilities.

## Landing page and full map

1. Place Explore Palo between Glance and OfficesSection in Home.astro.
   Keep search and hotlines above it. Reuse the existing office panel if
   that avoids repeating census facts. Show a local preview and location list
   side by side on desktop, stacked on phones.
2. Link to /map/ and individual destinations using stable anchors. Render
   names, addresses and directions links in HTML. Keep locations without
   coordinates in the list. Hide the preview when no pins qualify.
3. Load Leaflet and tiles on explicit activation. Before choosing a provider,
   document licensing, attribution, request limits, cost and privacy. Keep
   attribution visible. Preserve the current geolocation restriction.
4. Filter by name and category. Update list, count and markers together.
   Selecting a building reveals its offices and services. Support clear filters,
   an empty result message and direct links to the selected location.
5. Keep the list usable if tiles fail. Provide keyboard controls and a way
   to leave the map. Avoid trapping touch scrolling. Explain external
   directions links before the visitor leaves BetterPalo.

Pass when the homepage makes zero map-provider requests before activation,
the preview reserves its space, and a resident can find the same destination
with scripts disabled, a blocked tile host or a keyboard. Test both languages
and the back button after opening a profile.

## Office profiles

Generate /offices/[id]/ from verified offices. Show mandate, available contacts,
hours, services, location and sources. Link from the directory, related guides
and map. Test two offices sharing a pin and one with no public address.

## Barangays and statistics

Build /barangays/ from the existing census records. Offer alphabetical browsing,
name search and a link to /statistics/. Generate /barangays/[id]/ when there
is useful verified detail beyond the directory entry, such as hall directions,
contacts or local facilities. Retain the About page entry point.

Display population, reference date, geographic coverage and source on
/statistics/. Pair each chart with an HTML table. Test 33 unique barangays
for the current edition, reconcile the sum against the same census release
and explain any documented discrepancy. Never treat a missing value as zero.
Boundary polygons are a [separate project](civic-information.md#barangay-boundaries).
