---
title: Palo transparency source checks
description: Public routes for checking Palo budget transfers, audits, disclosures, and procurement notices.
---

Checked December 8, 2026 for the [v2 transparency links guide](../roadmap.md#1-publish-a-transparency-links-guide).
The checks distinguish an official portal from a Palo result that a reader
can open directly.

The December 9 recheck returned HTTP 200 for the Palo COMPASS snapshot and
the PhilGEPS bid example. The COA archive and Palo compliance report entry
returned HTTP 403 again. The DILG policy overview loaded, and the filing
portal hostname still did not resolve. The DILG Leyte directory leads to
a Palo contact page. It offered no filing link on this check.
[DILG Leyte Palo page](https://sites.google.com/view/dilg-province-of-leyte/lgus/palo)

## Budget transfers and grants

**COMPASS, Department of Budget and Management.** The saved Palo link loaded
in Chromium with Leyte, Palo, and FY 2026 selected. The page showed National
Tax Allotment, Local Government Support Fund grants, and National Wealth
shares. With all barangays selected, the combined transfer total included
municipal and barangay records. Describe this as a view of national transfers
and grants and leave the amounts on COMPASS. [Palo FY 2026 snapshot](https://compass.gov.ph/lgu-snapshot?province=Leyte&snapFy=2026&city=Palo),
[DBM announcement](https://www.dbm.gov.ph/index.php/management-2/4275-follow-every-peso-pbbm-orders-gov-t-wide-disclosure-of-budget-procurement-project-data-through-dbm-compass)

If the saved selection changes, start at **Local Governments → LGU Snapshot**,
choose **Leyte → Palo**, and select the fiscal year. Confirm whether the reader
wants the municipal tier or a barangay before interpreting a combined view.
[COMPASS homepage](https://compass.gov.ph/)

## Audit reports

**Commission on Audit.** The agency publishes separate annual and compliance
audit archives. COA's indexed entry for Palo is a calendar-year 2025
compliance report about disaster risk reduction and management funding.
It is narrower than a full municipal financial audit. Direct requests to the
COA archive and the Palo entry returned HTTP 403 in Chromium, so verify the
download from a regular connection before offering a direct file link.
[COA annual audit archive](https://www.coa.gov.ph/reports/annual-audit-reports/),
[COA Palo compliance report entry](https://www.coa.gov.ph/wpfd_file/palo-compliance-audit-report-2025/)

For a general audit lookup, start in **Annual Audit Reports → Local Government
Units**, then look for **Region VIII / Eastern Visayas → Leyte → Palo** in the
desired reporting year. The availability of a specific annual report download
for Palo remains unconfirmed. [COA LGU annual audit index](https://www.coa.gov.ph/reports/annual-audit-reports/aar-local-government-units/)

The Palo council archive also has a year selector for municipal audit
reports. Treat it as a lead until the archive publisher is verified and its
downloads can be matched to COA. [Palo council audit archive](https://palosb.com/official_website/Coa/audit_report_palo)

## Local financial disclosures

**DILG Full Disclosure Policy Portal.** DILG describes this portal as the public
repository for LGU financial disclosures. The portal hostname did not resolve
in Chromium on this check. A Palo filing, a working quarterly filter, and a
shareable Palo result are still unverified. The transparency guide directs
readers to the policy overview until a public filing route is confirmed.
[DILG Full Disclosure Policy overview](https://sarangani.region12.dilg.gov.ph/program-and-projects/full-disclosure-policy/)

The Palo council archive has a candidate FY 2026 annual budget document,
Appropriation Ordinance No. 2025-03. Keep it as a source lead until the
publisher is verified. [Budget ordinance PDF](https://palosb.com/official_website/assets/uploads/Appropriation_Ordinance/APPROPRIATION%20ORDINANCE%20NO%202025-03.pdf)

## Procurement notices

**PhilGEPS.** The public notice for the Bantay Dagat pump boat, reference
`11436802`, identifies the buyer as `MUNICIPALITY OF PALO - LEYTE LEYTE`.
PhilGEPS lists it as published in November 2024 and marked awarded. Use this
link as a historical example of a bid notice. [Palo bid notice](https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/PrintableBidNoticeAbstractUI.aspx?refid=11436802)

For other records, direct residents to public opportunities or award notices
and show the exact procuring entity string so they can distinguish Palo
Municipality from national or provincial offices located in Palo. A reusable
Palo-only results URL was not established.
[Open Opportunities](https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/SplashOpenOpportunitiesUI.aspx?ClickFrom=OpenOpp&menuIndex=3),
[Recent Award Notices](https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/RecentAwardNoticeUI.aspx?menuIndex=3),
[PhilGEPS public search help](https://notices.philgeps.gov.ph/GEPS/helppages/public/helppagecontent.htm)

## Community references

The [December 26, 2026 review](community-source-checks.md) revisited the
December 9 findings for [#100](https://github.com/BetterPalo/BetterPalo/issues/100).

- The [BetterGov Palo dossier](https://audits.bettergov.ph/lgu/mun-palo-leyte)
  matches the 2025 inventory balance on PDF page 342 of BetterGov's copy
  of the Commission on Audit report. The [official volume page](https://www.coa.gov.ph/wpfd_file/cy-2025-annual-financial-report-for-the-local-government-and-bangsamoro-government-volume-ii/)
  returned HTTP 403. Obtain a copy from the Commission on Audit before
  publishing the finding.
- All 400 classifications and values in [PlaceCheck's Palo data](https://placecheck.bettergov.ph/data/zonal/towns/0803739000.json)
  match the cited rows in the [Bureau of Internal Revenue schedule](https://www.bir.gov.ph/zonal-values).
  The schedule starts February 17, 2024 under Department of Finance Order
  011-2024. Check for later orders and confirm which row applies to the
  parcel before using a value.
