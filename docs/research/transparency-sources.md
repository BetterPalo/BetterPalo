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

### Audit records checked on December 21, 2026 for #109

The Commission on Audit entry for [Palo Compliance Audit Report 2025](https://www.coa.gov.ph/wpfd_file/palo-compliance-audit-report-2025/)
describes a management letter for January 1 through December 31, 2025.
The letter covers the required allocation for the Local Disaster Risk
Reduction and Management Fund. It also covers how the investment program,
financial plan and budget align with the disaster plan. The listing gives
July 8, 2026 as the creation date and 0.96 MB as the file size.

Open the entry or search the [COA local government compliance
archive](https://www.coa.gov.ph/reports/compliance-audit-reports/local-government-units/)
for the exact title. Select **Download** and check the municipality, Leyte
province, period and audit scope inside the file. The archive, the entry
and the annual audit index all returned HTTP 403. The review confirmed
only the indexed description. The file, direct download link and findings remain unverified.

The archive has a separate annual report. In the [Palo council audit
archive](https://palosb.com/official_website/Coa/audit_report_palo), choose
**2025** under LGU Palo COA Audit Reports. Select **View/Download**. The row dated
July 2, 2026 opens a [141-page scanned annual audit report for the
Municipality of Palo, Province of Leyte, year ended December 31,
2025](https://palosb.com/official_website/assets/uploads/Audit_Report_Palo/ANNUAL_AUDIT_REPORT_ON_THE_MUNICIPALITY_OF_PALO_PROVINCE_OF_LEYTE_FOR_THE_YEAR_ENDED_DECEMBER_31,2025.pdf).
The title here follows the archive filename. PDF page 1 is the May 21,
2026 transmittal from COA Regional Office VIII to the Palo council.
Page 2 is a blank action plan form. The executive summary on page 3
describes a municipal financial and compliance audit. The disaster fund
was one of several subjects. The scan does not establish what the separate
management letter says. Confirm who runs the archive and compare the scan
with the Commission on Audit original before citing it as a verified copy.
See the [council archive review for #108 and #116](council-archive-review.md).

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

### Filing search on December 21, 2026 for #109

The [DILG Region XII policy overview](https://sarangani.region12.dilg.gov.ph/program-and-projects/full-disclosure-policy/)
loaded in Chromium and lists the [default portal page](https://fdpp.dilg.gov.ph/fdpp/default).
The [DILG Leyte Palo directory](https://sites.google.com/view/dilg-province-of-leyte/lgus/palo)
links to the [portal homepage](https://fdpp.dilg.gov.ph/). Both portal URLs
failed with `ERR_NAME_NOT_RESOLVED`. Google Public DNS also returned
`NXDOMAIN` for the hostname. Neither route reached a filing search.

These search steps still need testing. Follow the portal link on either
DILG page. Look for the Municipality of Palo in Leyte, Eastern Visayas,
Region VIII. Select a reporting year, a quarterly document and a quarter
if available. Compare the issuing local government, title, year and quarter
in the file with the search result.
Record which filters work and test the link in a new browser session.

The review confirmed none of those details or a stable filing link.
The failed lookup gives no evidence about whether Palo filed. Leave the
portal and budget ordinance out of the guide as filing examples.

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

The [procurement award review for #120](procurement-award-review.md)
explains how to find award 5478784 in the PhilGEPS export.

## Community references

Checked December 9, 2026 for [BetterGov follow-up #100](https://github.com/BetterPalo/BetterPalo/issues/100).

- **BetterGov audits explorer.** The Palo municipality dossier loads and
  identifies the COA publication and page behind its FY 2025 audit findings.
  It is a community presentation. The corresponding COA volume is indexed,
  and access to the official download remains unconfirmed.
  [BetterGov Palo dossier](https://audits.bettergov.ph/lgu/mun-palo-leyte),
  [COA FY 2025 volume II](https://www.coa.gov.ph/wpfd_file/cy-2025-annual-financial-report-for-the-local-government-and-bangsamoro-government-volume-ii/)
- **PlaceCheck.** Its open zonal index contains an entry for Palo's PSGC
  `0803739000` with a schedule year of 2024. The exact BIR order and its
  applicability to a specific parcel remain unverified. Keep the dataset as
  a research lead for property service guides.
  [PlaceCheck data documentation](https://placecheck.bettergov.ph/data),
  [PSA geography code](https://psa.gov.ph/classification/psgc/barangays/0803739000),
  [BIR zonal value schedules](https://www.bir.gov.ph/zonal-values)
