---
title: Civic information and local history
description: Proposed v3 datasets, map layers and publication conditions.
---

Apply the [shared checks](index.md#shared-acceptance-criteria). Before building
each feature, record a sample source, reuse rights, coverage, update cadence,
reviewer and withdrawal procedure. Defer features without maintained sources.

## Barangay boundaries

Extend the [locator](explore-palo.md) with an optional, separately loaded
GeoJSON layer. Document the publisher, date, license, attribution and any
simplification. Join by stable barangay ID. Validate geometry, coordinate
order and one feature per current barangay. Check alignment and shared edges
after simplification. Explain boundary limitations and census vintage.

Selecting a polygon or list item opens the same profile and population data.
Test all 33 joins, keyboard access, a failed download and the default map
with boundaries disabled. Add schools, public facilities and projects as
independent layers. Only display evacuation designations from current official
sources with date and issuing authority. Never imply live availability.

## Public records

| Route | Minimum useful record |
| --- | --- |
| /projects/ | Official identifier, scope, location, agency and dated status |
| /budget/ | Fiscal year, issuing body, document and clearly labeled amount type |
| /procurement/ | Reference, procuring entity, dated notice or award and original |
| /council/ | Session date, minutes and links to published measures |
| /legislation/ | Expanded verified series with type, number, date and original |
| /open-data/ | Reusable public dataset, license, field definitions, version and date |

Build static indexes with year or type filters and permanent record links.
Preserve original titles. Distinguish proposed budgets, appropriations,
awards and actual spending. Test missing years, corrections, duplicate
numbers across series and incomplete coverage. Never sum incompatible figures.
Exclude restricted or personal fields from downloads and test the exported
record count against eligible rows. Live dashboards require a separate decision.

## Local history and events

On /history/, cite each dated entry and identify uncertain dates. On /events/,
include organizer, location, local date and official announcement. Remove
expired events from upcoming lists and show cancellations. Test date rollover,
missing images and withdrawn sources.

## Waray

Start with a small set of frequently used guides after a fluent reviewer
is available. Agree on terminology and review translated steps against the
same Charter edition. Test language switching, fallback, search and print
before expanding the pilot.
