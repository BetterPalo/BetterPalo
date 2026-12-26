# Palo council records for August and September 2026

The public index covers two measures from September 22. The August 18
minutes identify a third candidate, Appropriation Ordinance 2026-02.
It shares a number with a personnel ordinance and lists an effectivity date
before the mayor's approval. Neither the August session nor the appropriation
ordinance has passed review.

This review used records retrieved and checked on December 21, 2026 for
[#108](https://github.com/BetterPalo/BetterPalo/issues/108) and
[#116](https://github.com/BetterPalo/BetterPalo/issues/116).

## Who publishes the listings?

The [archive home](https://palosb.com/official_website/) identifies the
Sangguniang Bayan of Palo and links to its [ordinances](https://palosb.com/official_website/Ordinances/index),
[resolutions](https://palosb.com/official_website/Resolutions/index),
[appropriation ordinances](https://palosb.com/official_website/Appropriation_Ordinance/index)
and [minutes](https://palosb.com/official_website/Minutes/index).
The footer names the council, and the signed records checked here match
copies in provincial packets. Searches of Philippine government sites and
council announcements found no independent confirmation of who runs the
archive. The listings have no confirmed publication date.

Treat the listings as leads until an official site links to the archive
or the council secretary confirms who maintains it. Cite the signed record
through **View PDF** and use the page number in the PDF viewer. The filters
do not give permanent links. Searching the minutes for `2026-08-18` returned
no rows. Selecting August and 2026 returned four, including August 18.
Try both searches before drawing conclusions about missing sessions.

## 64th regular session on September 22, 2026

Each number returned one row in its archive list. The type, series, number
and date match the [published records](../../src/content/legislation.yaml)
and the signed municipal records in the [provincial packet](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf).
The full titles agree across all three sources after converting the text
to uppercase. The table summarizes each subject.

| Type | Series | Number | Listed and session date | Original and archive evidence |
| --- | --- | --- | --- | --- |
| Municipal ordinance | 2026 | 2026-08 | 2026-09-22 | The ordinance combines barangay clearance issuance and fee collection. [Packet pages 4 to 7](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf#page=4) and [archive page 1](https://palosb.com/official_website/assets/uploads/ordinances/MUNICIPAL_ORDINANCE_NO._2026-08_AN_ORDINANCE_INTEGRATING_THE_ISSUANCE_OF_BARANGAY_CLEARANCE_AND_THE_COLLECTION_OF_THE_CORRESPONDING_BARANGAY_CLEARANCE_FEE_BY_THE_MUNICIPALITY_OF_PALO_LEYTE..pdf#page=1). |
| Municipal resolution | 2026 | 2026-184 | 2026-09-22 | The resolution authorizes TUPAD agreements with the Department of Labor and Employment in Region 8. [Packet page 8](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf#page=8), session heading on page 4, and [signed resolution page 1](https://palosb.com/official_website/assets/uploads/resolutions/MUNICIPAL_RESOLUTION_NO._2026-184.pdf#page=1). |

Packet page 8 also mentions draft D-2026-09. Use the final ordinance number
on page 4. The archive ordinance file ends with a minutes page containing
the resolution. Use packet page 7 for the ordinance approval and effectivity
clause. The session date alone cannot establish completion of posting or
publication. See the [packet provenance](../data-sources.md#municipal-legislation)
for the signed transmittal and October 27 provincial agenda.

## 59th regular session on August 18, 2026

The 12th Sangguniang Bayan of Palo issued the [19-page municipal minutes](https://palosb.com/official_website/assets/uploads/Minutes/MINUTES_AUGUST_18,_2026.pdf).
Page 1 identifies the session. The secretary certifies the date on
[page 19](https://palosb.com/official_website/assets/uploads/Minutes/MINUTES_AUGUST_18,_2026.pdf#page=19),
with signatures and attestation. A separate
[provincial packet on Carlo Loreto's site](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-1.pdf#page=4)
reproduces the municipal excerpt on pages 4 to 8. Page 3 records the provincial
referral. This corroborates the budget measure only.

The council minutes give the following title for Appropriation Ordinance
2026-02, series of 2026, on [page 6, lines 275 to 279](https://palosb.com/official_website/assets/uploads/Minutes/MINUTES_AUGUST_18,_2026.pdf#page=6).
Only the line breaks have changed.

> AN ORDINANCE AUTHORIZING SUPPLEMENTAL BUDGET NO. 2, SERIES OF 2026, OF THE
> MUNICIPALITY OF PALO, LEYTE, INVOLVING AN AMOUNT OF TWELVE MILLION FOUR
> THOUSAND FOUR HUNDRED TWO PESOS (₱12,004,402.00) FOR ADDITIONAL FUNDING
> OF PERSONNEL SERVICES, CAPITAL OUTLAY, SPECIAL PURPOSE APPROPRIATIONS,
> DEVELOPMENT FUND, AND CALAMITY FUND.

Compare minutes pages 6 to 8 with the [standalone excerpt, pages 1 to 5](https://palosb.com/official_website/assets/uploads/Appropriation_Ordinance/APPROPRIATION_ORDINANCE_NO._2026-02_SUPPLEMENTAL_BUDGET_NO._2_series_of_2026.pdf)
and [provincial packet page 8](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-1.pdf#page=8).
Section 5 gives September 1, 2026 as the effectivity date. The mayor's
approval line reads September 10, 2026. Ask the council to explain those
dates before stating when the ordinance took effect. The review found no
separate enactment date. Do not infer one from the upload folder.

The minutes also list municipal resolutions 2026-154 through 2026-161 on
pages 2 to 5, 9 and 16 to 18. Municipal ordinances 2026-06 and 2026-07
appear on pages 10 to 15. Each still needs a separate comparison. The
review excludes draft numbers and resolutions by other bodies.

## What to check before publication

The ordinary ordinance list also returned a May 19 personnel measure for
2026-02. The [schema](../../src/lib/schemas/legislation.ts) groups both
measures as ordinances. Distinguish the appropriation series in the record
identifier, the visible label and the export. Otherwise readers will see
two ordinances with the same number.

The English and Filipino legislation pages each had one anchor per published
record. Each correction link identified the local page, the record fragment
and the packet page. All nine legislation tests passed. They cover repeated
numbers across years and types and reject duplicate identifiers. The records
checked here cover only 2026. Repeat the checks in both languages with the
appropriation series before publication.

The archive footer reserves rights. The review found no open license for
the scans. Link to the originals and keep scans out of the repository.
The [metadata export](../../src/lib/legislation-export.ts) contained only the
two September records. CC0 applies to BetterPalo's factual metadata.
The download excludes titles, scans, notes and verifier identities.

Keep the August candidate at `needs_confirmation`. Leave `verified_by`
and `last_verified` unset until a team member checks the cited originals
and records their handle and review date under
[ADR 0017](../decisions/0017-verification-by-data-risk.md).
The December 9 verification covers only the September records.
