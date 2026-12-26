# Palo records in BetterGov and PlaceCheck

The December 26, 2026 review for [#100](https://github.com/BetterPalo/BetterPalo/issues/100)
checked two community tools. BetterGov's audit figure matches its own copy
of the report. PlaceCheck's Palo classifications and values match the
Bureau of Internal Revenue workbook.

## BetterGov audit finding for 2025

The [Palo dossier](https://audits.bettergov.ph/lgu/mun-palo-leyte) loads its
data with JavaScript. The comparison used BetterGov's regional JSON file.
BetterGov's copy of the Commission on Audit report lists an inventory
balance of PHP 1.36 million on December 31, 2025. No physical count
confirmed that balance. The figure cannot tell us how much stock Palo
held or lost.

1. In BetterGov's [Region VIII findings](https://audits.bettergov.ph/data/findings/R08.json),
   open `mun-palo-leyte`, then `2025` and `Inventories & Supplies`.
   The `pg` field points to page `342`. The `amt` field stores `1360000`
   in pesos. Treat it as the rounded figure in the report.
2. Open the [community copy of COA's 2025 Annual Financial Report, Volume II](https://audits-assets.bettergov.ph/pdfs/lgu/2025_Volume_II.pdf#page=342)
   for local government and the Bangsamoro government. PDF page 342 is
   printed page 338. The auditors give Palo a qualified opinion in row 29.
   The third finding in that row lists the same balance and date.
   Row 30 covers Palompon.

The [COA volume page](https://www.coa.gov.ph/wpfd_file/cy-2025-annual-financial-report-for-the-local-government-and-bangsamoro-government-volume-ii/)
returned HTTP 403. The 618-page PDF matched the SHA-256 checksum in
[BetterGov's source list](https://audits.bettergov.ph/data/sources_methodology.json)
under `coa-lgu-2025-volume-ii`. BetterGov hosts both files, so the
checksum cannot authenticate the copy against the original. Before
publication, a reviewer must obtain a copy from the Commission on Audit
and compare the finding as part of [#109](https://github.com/BetterPalo/BetterPalo/issues/109).

## PlaceCheck zonal schedule for Palo, Leyte

The [verified municipal profile](../../src/content/profile.yaml#L55-L63)
lists `0803739000` as Palo's Philippine Standard Geographic Code.
Zyxavy checked it on December 6, 2026. A direct request to the
[Philippine Statistics Authority page](https://psa.gov.ph/classification/psgc/barangays/0803739000)
on December 26 returned a browser challenge.
The [PlaceCheck index](https://placecheck.bettergov.ph/data/zonal/index.json)
gives 2024 in the town's `y` field. Its [Palo data](https://placecheck.bettergov.ph/data/zonal/towns/0803739000.json)
identify Revenue District Office 88, Tacloban City, and Department Order
011-2024.

The index labels its geographic code edition `Q2_2024`, while
[PlaceCheck's data guide](https://placecheck.bettergov.ph/data) says
3Q 2026. The Palo code matches the verified profile. Which edition
PlaceCheck used remains unclear. The `y` field gives the schedule year.

The Department of Finance issued [Department Order 011-2024](https://naro.law.upd.edu.ph/issuances/5245)
on January 12, 2024. The [certified copy, page 1](https://naro.law.upd.edu.ph/storage/01JW7PKSRZDR8GQN1S6AGRWK6W.pdf#page=1)
names Palo among the Leyte municipalities and says the order takes effect
immediately. The University of the Philippines Law Center records July 16,
2024 as the filing date.

The Bureau of Internal Revenue publishes the [zonal schedules](https://www.bir.gov.ph/zonal-values).
PlaceCheck's Palo file gives the download link in `src[0].url`.
The comparison used `RDO No. 88 - Tacloban City, Leyte.xls` from that
[District 88 ZIP file](https://bir-cdn.bir.gov.ph/BIR/pdf/RDO%20No.%2088%20-%20Tacloban%20City,%20Leyte.zip).

- The `NOTICE` sheet lists February 17, 2024 through "Present" for the
  order in row 13. Row 14 includes Palo in the first revision. The workbook
  gives no fixed end date. Use February 17 as the schedule start date.
  The order does not explain why the schedule starts after the issue date.
- On `Sheet 10 (DO 011-24)`, rows 12983 through 12986 identify Leyte,
  Palo, Barangay Buri, the order and the February 17 start date. Row 12988
  covers Acebedo Street between Peñero Street and San Salvador Street.
  Its classification is `CR` and its value is PHP 20,000 per square metre.
- PlaceCheck cites 400 distinct Palo rows. Every classification and value
  matched columns C and D in the workbook. The references start at
  row 12988 and end at row 13639. The next municipality, Pastrana,
  starts on row 13645.

PlaceCheck's year matches the workbook. The review did not establish
whether a later order supersedes this schedule or which row applies to a
specific parcel. Keep parcel values and tax advice out of the service guides.
