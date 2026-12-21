---
title: Data sources
---

How BetterPalo records where its data came from and what terms apply.

## Source hierarchy

| Level | Source type | Use |
| --- | --- | --- |
| 1 | Current official LGU document, issuance, or office confirmation | Primary authority for Palo-specific service rules, fees, and contacts |
| 2 | Official national government source | Primary authority for national services, official statistics, and national programs |
| 3 | Official government directory (for example, a DILG provincial profile) | Reference for officials and public contacts; check freshness before use |
| 4 | Official LGU social media | Discovery of announcements and updates; link the supporting document where one exists |
| 5 | Third-party aggregator or mirror | Research lead only; verify against levels 1 to 3 |
| 6 | Community contribution | Unverified until a maintainer checks it against levels 1 to 3 |

Levels 4 to 6 are never enough on their own to publish a fee, requirement,
processing time, or contact number.

## Register

| Dataset | Fields published | Source | Source URL | Retrieved | Verified by | Terms | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Palo Citizen's Charter 2026 (2nd Edition): cedula service | Requirements, steps, fees, processing time, complaint procedure | Level 1: official LGU PDF | [Charter PDF](http://210.213.142.34/home/homepage_data/pdf_chart/20260512/20260512.pdf) | 2026-11-06 | Zyxavy, 2026-11-20 | Public official document | PDF pages 225-227 and 255 (#26). The transcriber re-read it against the PDF on 2026-11-18 (same file as the LGU server copy), no mismatches. |

## Municipal legislation

The starter dataset contains two verified records from the Palo Sangguniang
Bayan session on September 22, 2026. Both are reproduced excerpts from the
Palo council minutes in Item 01 of the October 27 Leyte Provincial Board agenda.
A sitting board member hosts the packet on his own domain. The signed
municipal transmittal confirms the ordinance number, title, and session date.
Page numbers refer to the PDF viewer. Zyxavy reviewed both records on
December 9, 2026. [Provincial agenda](https://carloloreto.com.ph/2026/10/23/agenda-of-the-62nd-regular-session-sangguniang-panlalawigan-province-of-leyte-october-27-2026/),
[municipal transmittal](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf#page=3)

| Record | Source | Scan checked |
| --- | --- | --- |
| Municipal Ordinance 2026-08 | [Palo ordinance, PDF pages 4 to 7](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf#page=4) | 2026-12-09 |
| Municipal Resolution 2026-184 | [Approved resolution in the Palo minutes, PDF page 8](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf#page=8) | 2026-12-09 |

The council archive's four-page copy returned HTTP 200 on December 9, 2026.
The ordinance number, title, and session date match on page 1. Page 4
contains the approved resolution with the same number and title as the
agenda packet. Both records use level 1 for the municipal documents
reproduced in the packet and corroborated by the archive copy.
[Council archive copy](https://palosb.com/official_website/assets/uploads/ordinances/MUNICIPAL_ORDINANCE_NO._2026-08_AN_ORDINANCE_INTEGRATING_THE_ISSUANCE_OF_BARANGAY_CLEARANCE_AND_THE_COLLECTION_OF_THE_CORRESPONDING_BARANGAY_CLEARANCE_FEE_BY_THE_MUNICIPALITY_OF_PALO_LEYTE..pdf)

Use the council session date recorded in the municipality's document. Record
any independently verified approval or effectivity dates separately.

The [December 21, 2026 council archive review](research/council-archive-review.md)
matched both September entries to their listings and scans. The review found
no independent confirmation of who publishes the archive. The August 18
minutes and a provincial packet identify Appropriation Ordinance 2026-02.
A personnel ordinance shares that number. The appropriation ordinance lists
an effectivity date before the mayor's approval. Distinguish the two series
and confirm the dates before adding the August record to the index or export.

## Civic records

The [transparency source checks](research/transparency-sources.md) record the
publisher, coverage, and navigation for each portal. Zyxavy documented the
December 8, 2026 source checks in PR #102. The December 9 recheck confirmed
access to the COMPASS snapshot and PhilGEPS bid notice. The December 21 checks
did not change which records qualify for publication.

| Source | Palo coverage and period | Publication |
| --- | --- | --- |
| Department of Budget and Management, COMPASS | FY 2026 Palo snapshot, with Leyte and Palo selected. The all-barangays view includes municipal and barangay transfers. | Link to the snapshot and explain how to select fiscal year and government tier. |
| Commission on Audit | On December 21, 2026, the 2025 Palo disaster fund compliance entry and the annual audit index returned HTTP 403. Pages 1 to 3 of the [council's copy](research/transparency-sources.md#audit-reports) identify a broader 2025 municipal audit. | Give directions to the archive. Check the council copy against the original. The review did not reach the separate disaster fund management letter. |
| DILG Full Disclosure Policy | On December 21, 2026, the [Palo directory and policy overview](research/transparency-sources.md#local-financial-disclosures) pointed to the same portal host. Neither address resolved. | Link to the policy overview until a reviewer confirms a Palo filing and the quarterly filter. |
| PhilGEPS | PhilGEPS published bid 11436802 on November 6, 2024 and marks it "Awarded". The [December 21, 2026 award review](research/procurement-award-review.md) matched line 1 to award 5478784 in the fourth quarter export for 2024. | Keep the bid and buyer on the site. The team still needs to verify the award. The review found no direct award link or shareable filter for Palo alone. The export does not establish payment. |
| BetterGov audits explorer | The community Palo dossier cites a COA volume and page. Access to the official COA download remains unconfirmed. | Keep the dossier as a discovery lead. |
| PlaceCheck | The community zonal index lists Palo PSGC 0803739000 with a 2024 schedule year. The corresponding BIR order and its applicability remain unverified. | Keep the index as a discovery lead. |

| Index | Sample source and coverage | Reuse and review |
| --- | --- | --- |
| Council sessions | [Minutes excerpt for September 22, 2026](https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf#page=4) in the provincial agenda packet, reviewed by Zyxavy on December 9, 2026. | Link to the excerpt and the verified measures for that session. BetterPalo does not host a scan of the minutes. |
| Procurement | [PhilGEPS bid notice 11436802](https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/PrintableBidNoticeAbstractUI.aspx?refid=11436802), from the December 8, 2026 check that Zyxavy documented in PR #102. | Link to the original and publish the reference, buyer, month, and status. |
| Open data | BetterPalo's municipal legislation index begins with two measures from September 22, 2026. | BetterPalo's factual metadata is CC0 1.0. The download omits source document text, internal notes, and reviewer identities. |

Review the civic indexes quarterly and when a source changes. Use the
record-specific correction link to identify the affected entry. If provenance
can no longer be confirmed, mark the record as `needs_confirmation` or
`outdated` and rebuild. The record is then removed from the public index
and any associated export. Keep the original URL in the record for review.
Local budget and project indexes still need verified documents for Palo.

## Source leads

Leads are sources the team has found but not yet verified. They are not register
entries and nothing from them is published until it reaches the register.

| Lead | Location | Level | What to check | Status |
| --- | --- | --- | --- | --- |
| Official LGU of Palo website | [http://210.213.142.34/home/?page=home](http://210.213.142.34/home/?page=home) | 1 (unconfirmed by the LGU) | Whether it hosts the current Citizen's Charter, officials, offices, and hotlines; the LGU has not confirmed that this address is official, so record the retrieval date of each document | Reported by the team, 2026-11-06 |
| `palo-leyte.gov.ph` | [https://www.palo-leyte.gov.ph](https://www.palo-leyte.gov.ph) | 1 (unconfirmed by the LGU) | Listed on Wikipedia as the official site; check whether it is live or replaced by the address above | Did not resolve in an automated check, 2026-11-12; recheck from a normal connection before dropping it; 2026-11-21: did not resolve (curl error 6; no DNS record for the www or apex host, over http or https) |
| Palo BPLS (iBPLS) | [https://bpbc.ibpls.com/paloleyte/](https://bpbc.ibpls.com/paloleyte/) | 1 (unconfirmed by the LGU) | Which transactions work end to end; see the BPLS caution below | Page identifies as Palo, 2026-11-06 |
| Sangguniang Bayan of Palo | [https://palosb.com/official_website/](https://palosb.com/official_website/) | 1 for signed municipal records | Confirm who runs the archive. Compare audit copies with the originals and check the apparent placeholder hotlines. | The December 21, 2026 review matched individual scans to provincial copies. The archive publisher remains unconfirmed. |
| DILG Province of Leyte, Palo profile | [https://sites.google.com/view/dilg-province-of-leyte/lgus/palo](https://sites.google.com/view/dilg-province-of-leyte/lgus/palo) | 3 | No visible update date; cross-check officials and contacts against the LGU site and the Charter | Unverified |
| PSA 2024 Census of Population | PSA RSSO 08, "Highlights of the 2024 Census of Population (2024 POPCEN) in the Municipality of Palo", special release 25SR0837-137, released 29 December 2025, Table 4 "Total Population by Barangay, Palo, Leyte: 2024" (PDF page 3); [PDF](https://rsso08.psa.gov.ph/system/files/attachment-dir/2024POPCEN_Palo.pdf); [Leyte releases page](https://rsso08.psa.gov.ph/rsso08/leyte/all-releases) | 2 | Reference date 01 July 2024; declared official under Proclamation No. 973 dated 11 July 2025 | Table 4 transcribed into `barangays.yaml`, 2026-11-21; verified by Zyxavy, 2026-11-21; 33 rows sum to 80,291 |
| Palo Citizen's Charter (PDF) | [http://210.213.142.34/home/homepage_data/pdf_chart/20260512/20260512.pdf](http://210.213.142.34/home/homepage_data/pdf_chart/20260512/20260512.pdf) | 1 | Cover says "2026 (2nd Edition)"; approval date still unconfirmed by the LGU; see [the service inventory](research/citizens-charter-2026-inventory.md) and [Verifying without an LGU reply](#verifying-without-an-lgu-reply) | Downloaded and inventoried, 2026-11-06; accepted as the source for service guides, 2026-11-12 |
| Palo Tourism Portal | Project copy of the portal (no public URL recorded) | 5 | Spot names, descriptions, and offers; confirm each with the tourism office. Place types are the team's classification, not the portal's | Ported 2026-11-14; the portal cited no official sources |
| Citizen's Charter announcement | LGU Facebook page (via Govserv mirror) | 4 / 5 | The linked download goes to a third-party PDFfiller page; do not use it | Rejected as a source |
| BetterGov audits explorer | [Palo community dossier](https://audits.bettergov.ph/lgu/mun-palo-leyte) | 6 (community) | Compare its findings with the official COA publication before using them | Palo page loaded on 2026-12-09. See [the source check](research/transparency-sources.md#community-references). |
| Scribd upload "PALO-Leyte" | [https://www.scribd.com/document/566303202/PALO-Leyte](https://www.scribd.com/document/566303202/PALO-Leyte) | 5 | Unknown content and date; open it to see whether it is an older Charter edition. Research lead only | Found in web search, 2026-11-12; not opened |

## Link checks

Historical reachability checks for the resource directory. A check is not a
verification. For the current transparency guide links, see the
[transparency source checks](research/transparency-sources.md).

| Resource | URL | Result | Checked | Notes |
| --- | --- | --- | --- | --- |
| `lgu-website` | [http://210.213.142.34/home/](http://210.213.142.34/home/) | 200 | 2026-11-21 | No redirect |
| `citizens-charter` | [http://210.213.142.34/home/homepage_data/pdf_chart/20260512/20260512.pdf](http://210.213.142.34/home/homepage_data/pdf_chart/20260512/20260512.pdf) | 200 | 2026-11-21 | No redirect |
| `sangguniang-bayan` | [https://palosb.com/official_website/](https://palosb.com/official_website/) | 200 | 2026-11-21 | No redirect |
| `psa` | [https://psa.gov.ph](https://psa.gov.ph) | 403 | 2026-11-21 | Bot challenge to curl; open by hand before verifying |
| `psa-certificates` | [https://psahelpline.ph/](https://psahelpline.ph/) | 200 | 2026-11-21 | No redirect |
| `national-id` | [https://philsys.gov.ph](https://philsys.gov.ph) | 403 | 2026-11-21 | Bot challenge to curl; open by hand before verifying |
| `passport` | [https://passport.gov.ph](https://passport.gov.ph) | 403 | 2026-11-21 | Bot challenge to curl; open by hand before verifying |
| `lto` | [https://portal.lto.gov.ph](https://portal.lto.gov.ph) | 200 | 2026-11-21 | Redirects to [https://portal.lto.gov.ph/ords/f?p=1200:HOME::::::](https://portal.lto.gov.ph/ords/f?p=1200:HOME::::::) |
| `philhealth` | [https://www.philhealth.gov.ph](https://www.philhealth.gov.ph) | 200 | 2026-11-21 | No redirect |
| `sss` | [https://www.sss.gov.ph](https://www.sss.gov.ph) | 200 | 2026-11-21 | No redirect |
| `gsis` | [https://www.gsis.gov.ph](https://www.gsis.gov.ph) | 200 | 2026-11-21 | No redirect |
| `pag-ibig` | [https://www.pagibigfund.gov.ph](https://www.pagibigfund.gov.ph) | 200 | 2026-11-21 | No redirect |
| `nbi-clearance` | [https://clearance.nbi.gov.ph](https://clearance.nbi.gov.ph) | 200 | 2026-11-21 | No redirect |
| `bir` | [https://www.bir.gov.ph](https://www.bir.gov.ph) | 200 | 2026-11-21 | No redirect |
| `dswd` | [https://www.dswd.gov.ph](https://www.dswd.gov.ph) | 200 | 2026-11-21 | No redirect |
| `compass` | [https://compass.gov.ph/?quarter=Q2](https://compass.gov.ph/?quarter=Q2) | 200 | 2026-11-21 | URL supplied by the lead |
| `compass-palo` | [https://compass.gov.ph/lgu-snapshot?province=Leyte&snapFy=2026&city=Palo](https://compass.gov.ph/lgu-snapshot?province=Leyte&snapFy=2026&city=Palo) | 200 | 2026-11-21 | URL supplied by the lead |
| `palo-leyte.gov.ph` | [https://www.palo-leyte.gov.ph](https://www.palo-leyte.gov.ph) | No response | 2026-11-21 | No DNS record for the www or apex host; http:// also fails |

## Rules

- Record a source URL and a retrieval date for every dataset.
- Record who verified it and when. A service guide needs a second checker who
  did not transcribe it. Other data (tourism spots, statistics, officials,
  hotlines) can be verified by one team member, with a second check
  encouraged.
- Prefer primary sources. If only a secondary source exists, say why.
- Extract only the fields the site needs. Do not copy whole pages.
- Review each dataset quarterly or when the source changes.
- Corrections arrive through the data-correction issue form, which requires a
  source URL and a verification date.
- Two-click source rule: every fact links to the official document or page it
  came from, reachable in two clicks.
- Record the edition or effective date of the source (for example, the
  Citizen's Charter edition).
- Verified-only publishing gate for service guides: a guide is published only
  when it has a source, an edition or effective date, and a last-verified date.
  Unverified guides are not published.
- A missing page is better than a wrong one.

## Tourism spots

The spots in `src/content/tourism/` come from the Palo Tourism Portal, which
cites no official source. They are level 5 leads and are the one deliberate
exception to the verified-only gate: the page shows them with an **Unverified**
badge and a note to confirm details with the tourism office, instead of hiding
community leads. A spot loses the badge when `source`, `retrieved`,
`verified_by`, and `last_verified` are filled and `status` is `verified`. One
team member can do this; a second check is encouraged.

Photos follow [`licensing.md`](licensing.md). A third-party photo with unknown
terms is not used; [issue #64](https://github.com/BetterPalo/BetterPalo/issues/64)
tracks cleared photos.

## Verifying without an LGU reply

Decided 2026-11-12 in issue #24. The team is not coordinating with the LGU of Palo for
now (as of 2026-11-19). Working with the LGU takes many process steps, and the
project stays independent. No confirmation is coming, so nothing waits for one.

- A service guide may be marked `verified` when a second checker, who did not
  transcribe it, has compared it page by page against the Citizen's Charter PDF
  published on the LGU's own server (the 2026, 2nd Edition entry in the source
  leads). `verified` means "matches the published official source", not
  "confirmed by the LGU".
- The unofficial-site banner and the "report a wrong detail" link stay on every
  page.
- Phone numbers and hotlines follow the source level:
  - From a level 1 to 3 source (the Charter, an official LGU or national
    agency page, or an official directory), a team member may publish the
    number without a test call. Show the source and an "as of" date.
  - From level 4 or lower (a Facebook post, a mirror, a third-party site, word
    of mouth), the number stays unpublished until a test call confirms it.
  - Contacts of national agencies that the Charter itself prints (for example
    ARTA, PCC, and CCB on its Feedback and Complaint Mechanism page) may be
    published as printed, with the page cited. Decided 2026-11-14 for the cedula
    guide (#26) by the lead and the second checker.
- Claims that a transaction can be completed online through the BPLS stay
  unpublished until an end-to-end test confirms it. Exception, decided by the
  lead on 2026-11-19: the business permit guide lists the BPLS address the
  Charter prints (page 23) as an online channel, without any claim about which
  transactions finish online. See the BPLS caution below.
- Anything the Charter does not state stays `null`.
- The LGU has not confirmed the Charter's approval date or its official website
  address, and the team is not asking for now. Record the retrieval date of every document, and recheck published
  guides when a newer Charter edition appears on the LGU's server. If the LGU
  ever answers, record the confirmed date and address here and in the source
  leads.

## Verification cautions

- **BPLS link.** A permit-system URL seen in earlier research pointed at a
  different LGU. The page at `bpbc.ibpls.com/paloleyte/` now identifies itself
  as the Municipality of Palo BPLS and is run on DICT's iBPLS (its privacy
  notice names DICT's Data Protection Officer). As of 2026-11-06, Business
  Permit and Working Permit lead to a login page, and Building Permit and
  Occupancy Permit are marked "Soon". Test which transactions can be completed
  online, end to end, before a service guide says so.
  The Citizen's Charter's business permit service points to a different host,
  `bpbc4.ibpls.com/paloleyte/`. Checked 2026-11-19: both hosts answer and serve
  the same Palo page. The lead confirmed they are the same real system and that
  an account can be registered online. Registration is all that was tested: the
  team has no business to apply for, so no business permit transaction was tried.
  Whether a business permit can be completed online, end to end, is not
  confirmed. The lead decided on 2026-11-19 that the business permit guide
  lists the Charter's printed address (`bpbc4.ibpls.com/paloleyte/`) as an online
  channel, with no claim about what finishes online.
- **Official website address.** The LGU site the team found is served from a
  bare IP address over plain HTTP. Addresses like this can change without
  notice and browsers may show a "not secure" warning. The LGU has not
  confirmed that it is the official site, so record the retrieval date for every document taken
  from it, and save the document's own title and date so it can be found again
  if the address moves.
- **Census editions.** The PSA Region VIII special release for Palo found in
  research reports the 2020 census (76,213 as of May 1, 2020), not the 2024
  census. Always label a figure with its census year and reference date, and
  cite the 2024 table for 2024 figures.
- **Emergency hotlines.** Numbers on third-party sites may be placeholders. For
  a hotline, a wrong number is a safety problem. A number from a level 1 to 3
  source can be published with its source and date; from level 4 or lower,
  confirm it by calling the office first.
- **Mirrors and third-party sites** (for example, the Govserv Facebook mirror)
  are leads, not sources. Re-verify names, population figures, and contacts
  against the primary document or the office.
- **RA 11032.** Section 6 requires every office, including LGUs, to post an
  up-to-date Citizen's Charter on an information billboard, on its website, and
  in published materials, in English, Filipino, or the local dialect. Section 6
  itself sets no update schedule; confirm any annual-update rule against the
  implementing rules before citing a deadline.

## Government works

Under Republic Act No. 8293 (RA 8293), Section 176, no copyright subsists in a
work of the Government of the Philippines, but prior approval is necessary for
exploitation for profit. Record the source agency and do not claim ownership of
the government's work. See [`licensing.md`](licensing.md).

## Privacy

- Publish only contact details the LGU has already published for public offices
  and public officials.
- Do not publish signatures, personal emails, home addresses, or unpublished
  phone numbers.
- Remove personal data from uploaded screenshots and documents.

## Review

Review the register quarterly. A dataset with no verified source is removed or
marked unverified until a source is found.

## Palo barangay outlines

The [OCHA Philippines COD-AB v01 archive](https://data.humdata.org/dataset/cod-ab-phl)
credits NAMRIA and PSA. Its boundaries were created on 9 February 2018 and
reviewed on 1 April 2024. Retrieved on 12 December 2026 under
[CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/).
The original dataset and the extracts retain those terms. The site's CC0
dedication does not cover them. Neither the boundary layer nor the derived
neighbour lists establish current legal limits. The 2024 census is separate.

To reproduce the extracts, unzip the GeoJSON resource and run
`node scripts/extract-barangays.mjs /path/to/phl_admin4.geojson`.
The input SHA-256 is
`c1c08207a6bc07e82d439155f08299e17380fcc7b777d6ddec3bd5d96dbe81da`.
The script selects Palo in Leyte, removes the Pob. suffix and Cogon alias
when matching names, validates every census ID, rounds coordinates to seven
decimal places and draws a local SVG preview. Profile pages treat a shared
edge as a neighbour relationship. Touching at one point does not count.

Before replacing the layer, check the terms, geometry, names and shared edges
again. See the [map source review](research/explore-sources.md) for tile
provider terms. No map coordinates were inferred for offices.

The locator requests standard OpenStreetMap raster tiles only after activation.
It uses the browser cache, sends the referring origin, shows attribution and
does no bulk downloading or prefetching. The provider sees connection details.
This free, best-effort service offers no guaranteed quota or uptime. The HTML
list and locally stored geometry remain available if tiles fail. Revisit the
[OSMF tile policy](https://operations.osmfoundation.org/policies/tiles/) and
move to a suitable hosted provider if demand outgrows the public service.
