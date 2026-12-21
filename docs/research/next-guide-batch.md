---
title: Next guide batch
---

The shortlist for the second batch of service guides (#96), picked from the
[Charter inventory](citizens-charter-2026-inventory.md). The first batch has
twelve guides. The ten guides below follow the priority order for batch two.

The guides use the Palo Citizen's Charter 2026 (2nd Edition). A fresh download
on December 9, 2026 matched the saved 256-page copy. Each guide cites its
service pages and the complaint procedure on PDF page 255. Zyxavy reviewed
and approved all ten on December 9, 2026 under
[ADR 0017](../decisions/0017-verification-by-data-risk.md).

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

## Published coverage

The site has **22 published guide IDs**. They cover **22 of the 112 external
Charter entries** in the 2026 inventory. Count by Charter office and entry
letter. The business-permit guide covers both new permits and renewals under
the same entry. It counts as one guide and one Charter entry.

| Charter office and covered entries | Published guide IDs |
| --- | --- |
| Mayor, administration B | `mayors-certification` |
| Business Permits A | `business-permit` |
| Assessor A, F | `transfer-tax-declaration-ownership`, `certified-copy-tax-declaration` |
| Civil Registrar A, B, C, D, F, L | `timely-birth-registration`, `late-birth-registration`, `marriage-registration`, `timely-death-registration`, `marriage-license`, `civil-registry-certified-copy` |
| Engineer C, D | `building-permit`, `occupancy-permit` |
| Municipal Health C | `medical-and-health-certificate` |
| Planning and Development A | `zoning-certification` |
| Social Welfare A, E, G | `aid-to-individuals-in-crisis`, `solo-parent-id-ra-8972`, `pwd-id-ra-9442` |
| Senior Citizens A, C | `new-senior-citizen-id-and-booklets`, `social-pension-application` |
| Treasurer A, B, C | `cedula`, `real-property-tax-payment`, `real-property-tax-clearance` |

## Unpublished guide reviews

The [Civil Registrar review](civil-registrar-review.md),
[Social Welfare review](social-welfare-review.md) and
[Municipal Health review](municipal-health-review.md) list the sources,
drafts and questions for each office. Exclude drafts from both published
counts. Keep each draft at `needs_confirmation` until another team member
checks every field against the cited pages under
[ADR 0017](../decisions/0017-verification-by-data-risk.md).
A fluent Filipino speaker must review the Filipino text separately under #59.

## Next candidates for review

Claim an entry in Civil Registrar [#114](https://github.com/BetterPalo/BetterPalo/issues/114), Social Welfare [#117](https://github.com/BetterPalo/BetterPalo/issues/117) or Municipal
Health [#121](https://github.com/BetterPalo/BetterPalo/issues/121). Record the next edition comparison in [#118](https://github.com/BetterPalo/BetterPalo/issues/118). Keep the two
coverage counts above current when guides are published.

The goal is 50 verified guides. Check these entries against the Charter in
this order until traffic and search data are available. The page ranges below
come from the inventory and provide a starting point for that check.

| Priority | Charter entries | Reason |
| --- | --- | --- |
| 1 | Civil Registrar E, I and J, pp. 97–99 and 103–106 | Late death registration and civil record corrections have different requirements from timely registration. |
| 2 | Social Welfare B and D, pp. 200–203 | Check the scope of school referrals and eligibility with the source before describing any assistance. The published AICS guide already covers the combined crisis assistance entry. |
| 3 | Municipal Health A and K, pp. 140–144 and 158–159 | Confirm service access for outpatient care and animal bites. Use the health page if an office listing answers the question. |
| 4 | Employment A, pp. 44–45, and Agriculture A and C, pp. 56–57 and 59–62 | Extend coverage to recruitment, technical assistance and registration. |
| 5 | Public Market A and F, pp. 32–34 and 39–40, and Engineer A and E, pp. 124–126 and 133–135 | Add market stall and clearance procedures, electrical permits and fencing permits. |
| 6 | MDRRMO A and D, pp. 111 and 116–117 | Check how residents get preparedness materials and incident certification. |

Use the existing business-permit guide for verified renewal facts from
Business Permits A. Keep the BPLS route under
[#85](https://github.com/BetterPalo/BetterPalo/issues/85) until an end-to-end
test confirms it.

## Batch 2, in order

| # | Service | Office | Pages | Why now |
| --- | --- | --- | --- | --- |
| 1 | [Timely Registration of Birth](../../src/content/services/timely-birth-registration.yaml) | Civil Registrar | 91–92 | Every newborn; the most common civil registry service |
| 2 | [Late Registration of Birth](../../src/content/services/late-birth-registration.yaml) | Civil Registrar | 92–94 | Often needed for school, IDs and benefits; the requirements are hard to find |
| 3 | [Registration of Marriage](../../src/content/services/marriage-registration.yaml) | Civil Registrar | 94–95 | The step after the marriage license guide |
| 4 | [Timely Registration of Death](../../src/content/services/timely-death-registration.yaml) | Civil Registrar | 95–97 | Needed by every family that loses someone; often urgent |
| 5 | [Aid to Individuals in Crisis Situation (AICS)](../../src/content/services/aid-to-individuals-in-crisis.yaml) | MSWDO | 198–200 | Medical, burial and other crisis aid; high need, low awareness |
| 6 | [Social Pension Application](../../src/content/services/social-pension-application.yaml) | MSWDO – OSCA | 220–221 | The step after the senior citizen ID guide |
| 7 | [Collection of Real Property Taxes](../../src/content/services/real-property-tax-payment.yaml) | Treasurer | 227–228 | Paid every year by every property owner |
| 8 | [Transfer of Ownership of Tax Declaration](../../src/content/services/transfer-tax-declaration-ownership.yaml) | Assessor | 64–66 | Needed after every sale or inheritance of land |
| 9 | [Occupancy Permit](../../src/content/services/occupancy-permit.yaml) | Engineer | 131–133 | The step after the building permit guide |
| 10 | [Zoning Certification](../../src/content/services/zoning-certification.yaml) | MPDC | 175–177 | Asked for by the business and building permits |

## Charter details that need LGU clarification

- Confirm the age-17 requirements for late birth registration. Check how the
  10-day posting period relates to the 11-day return step in the table.
- Confirm the fee and processing time for timely marriage registration.
  The Charter gives one total and lists the fees alongside late registration.
- Confirm the occupancy permit pickup time. The main table lists one hour,
  and the payment checklist lists five minutes.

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
4. Track Filipino review under #59. A fluent reviewer checks the whole guide
   against the current source, including quantities, exceptions, fees and steps.
   Record the reviewer and date in `filipino.reviewed_by` and
   `filipino.reviewed_on`. Copy the English guide's `data-guide-revision`
   into `filipino.source_revision` and store the complete reviewed text under
   `filipino.text`. Source changes cause the Filipino guide to show the current
   English text until a new review is recorded.
