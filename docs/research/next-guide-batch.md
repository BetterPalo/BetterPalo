---
title: Next guide batch
---

The shortlist for the second batch of service guides (#96), picked from the
[Charter inventory](/research/citizens-charter-2026-inventory). Twelve guides are
published. This list says which ten to transcribe next and in what order.

Nothing here is a guide yet. Each one is transcribed as `needs_confirmation`
and needs a second checker before it is verified (ADR 0017).

## How these were picked

There is no traffic or search data yet, so demand is judged three ways:

1. **Life events.** Births, deaths, marriages, old age and crises reach almost
   every household.
2. **Pairs with a published guide.** A resident who reads one guide often needs
   the next step: the marriage license leads to marriage registration, and a
   building permit leads to an occupancy permit.
3. **Asked for by other services.** A certificate that other offices require
   (like the zoning certification) saves residents a second trip.

Once Web Analytics is on (#11), compare this list with the site's searches
and page views, and reorder it.

## Batch 2, in order

| # | Service | Office | Pages | Why now |
| --- | --- | --- | --- | --- |
| 1 | Timely Registration of Birth | Civil Registrar | 91–92 | Every newborn; the most common civil registry service |
| 2 | Late Registration of Birth | Civil Registrar | 92–94 | Often needed for school, IDs and benefits; the requirements are hard to find |
| 3 | Registration of Marriage | Civil Registrar | 94–95 | The step after the marriage license guide |
| 4 | Timely Registration of Death | Civil Registrar | 95–97 | Needed by every family that loses someone; often urgent |
| 5 | Aid to Individuals in Crisis Situation (AICS) | MSWDO | 198–200 | Medical, burial and other crisis aid; high need, low awareness |
| 6 | Social Pension Application | MSWDO – OSCA | 220–221 | The step after the senior citizen ID guide |
| 7 | Collection of Real Property Taxes | Treasurer | 227–228 | Paid every year by every property owner |
| 8 | Transfer of Ownership of Tax Declaration | Assessor | 64–66 | Needed after every sale or inheritance of land |
| 9 | Occupancy Permit | Engineer | 131–133 | The step after the building permit guide |
| 10 | Zoning Certification | MPDC | 175–177 | Asked for by the business and building permits |

## Held for later

- **Request for Emergency Response** (MDRRMO, 113–115). The home page hotlines
  already cover the urgent case, so a guide adds little.
- **Outpatient Consultation** and the other health services (140–165). These
  are walk-in care rather than paperwork; a single "Rural Health Unit" page
  may serve better than ten guides.
- **Locational Clearance** (MPDC, 177–181). It is long and highly technical;
  wait until the zoning certification guide is verified.
- **Public market stalls** (32–43). These matter to a small group of vendors.

## For each guide

1. Copy `src/content/services/_template.yaml` and transcribe the Charter pages
   word for word. Set `source_pages`.
2. Leave `status: needs_confirmation` and open a pull request.
3. A second team member checks every field against the PDF and sets
   `verified_by` and `last_verified` (ADR 0017).
4. Add the Filipino review to the list in #59.
