# Palo's Bantay Dagat pump boat bid and award

The PhilGEPS export links line 1 of bid 11436802 to award 5478784.
The purchaser appears as `MUNICIPALITY OF PALO - LEYTE LEYTE` in both
the bid and the export. The municipality set a budget of PHP 560,000.00.
The contract amount was PHP 556,000.00. Neither figure establishes
delivery, payment or savings. The [review for #120](https://github.com/BetterPalo/BetterPalo/issues/120)
examined no payment records.

## Bid and award records

| Official source | Notice publication date | Retrieved | Evidence |
| --- | --- | --- | --- |
| [PhilGEPS bid abstract 11436802](https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/PrintableBidNoticeAbstractUI.aspx?refid=11436802) | 2024-11-06 | 2026-12-21 | Solicitation 240144 names purchase request 24-10-811 for one Bantay Dagat pump boat. PhilGEPS marks the bid "Awarded". |
| [PhilGEPS 1.5, 2024 quarter 4 CSV](https://drive.google.com/uc?export=download&id=1y4-jcz_SmUiNd_oqyjtK9yWu1W1QCvHt) | 2025-04-08 | 2026-12-21 | PhilGEPS lists award 5478784 under Maritime Transport Equipment. It gives December 13, 2024 as the award date and "Updated" as the notice status. |

## How to find the award

1. Open [PhilGEPS Open Data](https://philgeps.gov.ph/CmsHomePages/open-data).
   Under **2024 Datasets**, find **PhilGEPS 1.5** and select **Quarter 4**.
   Google Drive may ask for confirmation before downloading `2024_Oct-Dec.csv`.
2. Filter `Bid Reference No.` to `11436802` and `Line Item No` to `1`.
   The same row lists `5478784` under `Award Reference No.`.
3. Compare the buyer, purchase request in the title, item description,
   quantity, budget and bid publication date with the bid abstract.
   Filtering by delivery province alone also includes unrelated buyers.

The export lists dates in day/month/year order. The award date is `13/12/2024`. PhilGEPS published the award notice on `08/04/2025`.
The quarter refers to the bid period. The review found no release date
for the export itself.

The [recent awards search](https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/RecentAwardNoticeUI.aspx?menuIndex=3)
did not return this notice. The review found no working link to a standalone
award abstract. Cite the export as a download and include the lookup fields.

## What the public pages show

The English page at `/procurement/#philgeps-11436802` and the Filipino page
at `/fil/procurement/#philgeps-11436802` link to the same bid and show its
status. Neither page displays an award amount or an empty award link.
Both correction links prefill the local record address and bid source.
The review stopped before submitting a report.

## What to check before publication

The bid and open data pages reserve rights. The terms link on the open
data page supplied no reuse license. Credit PhilGEPS and link to the
originals. Publish only factual fields. Exclude contact details, signatures,
personal names and copies of the source files. Confirm the terms before
redistributing material or applying an open license.

Test both languages with and without a verified award. If the award remains
unverified, keep the bid link and status. Omit unsupported dates, amounts
and links. A missing link does not mean the buyer made no award.

For a verified award, check that each notice has its own source link and
that the labels distinguish the dates and amounts. Check that a correction
identifies both references and the relevant source. The existing verification
covers the bid alone. A team member must verify the match and record the
review date under [ADR 0017](../decisions/0017-verification-by-data-risk.md).
