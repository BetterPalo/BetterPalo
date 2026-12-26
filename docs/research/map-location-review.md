# Palo office, hospital and barangay hall locations

The December 26, 2026 review for [#112](https://github.com/BetterPalo/BetterPalo/issues/112)
found two meeting venues and conflicting addresses for one hospital.
None of the three has a confirmed visitor entrance or coordinates for
the [map](../specs/explore-palo.md). Withhold directions until an independent
reviewer checks each address.

## Municipal Budget Office in Buri

The Municipality of Palo published [PhilGEPS notice 11436802](https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/PrintableBidNoticeAbstractUI.aspx?refid=11436802)
on November 6, 2024. The pre-bid conference table names the Municipal
Budget Office on the ground floor of the Municipal Annex Building at
San Roque Street and Acebedo Avenue, Barangay Buri, Palo, Leyte. Item 6
confirms the building and intersection for the November 14 conference.

Before using this 2024 venue for directions, confirm that
the [Office of the Municipal Budget Officer](../../src/content/offices.yaml)
still receives visitors there. The directory entry `budget` cites pages
86, 248 and 256 of the [2026 municipal Citizen's Charter](http://210.213.142.34/home/homepage_data/pdf_chart/20260512/20260512.pdf).
The November 21, 2026 directory check covers the office phone. This
review did not test the number. The notice lists San Salvador Street
and a phone number for the procurement contact.

Item 4 gives 8 a.m. to 5 p.m. on regular working days for inspecting bid
documents. General counter hours, room, entrance and step-free access
remain unknown. The [existing Municipal Hall directions](../../src/content/locations.yaml)
apply only to the Electronic Business One-Stop Shop.

## Leyte Provincial Hospital

The province lists Pawing. Both PhilHealth editions list Candahug.

| Source | Address and contact evidence |
| --- | --- |
| [Provincial Government of Leyte, Citizen's Charter, page 99](https://leyteprovince.gov.ph/wp-content/uploads/2026/04/CITIZENS-CHARTER-Leyte-2nd-Edition.pdf#page=99) | The provincial directory lists Barangay Pawing, Palo, Leyte. It assigns (053) 323-3054 to the emergency room and lists separate outpatient contacts. |
| [PhilHealth list of accredited hospitals and infirmaries, page 54](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/HOSP_022826.pdf#page=54) | The February 28, 2026 edition lists Candahug, Palo for Leyte Provincial Hospital in row 1,332. It gives (053) 323-3118 without naming a department. |
| [PhilHealth list of accredited hospitals and infirmaries, page 53](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/HOSP_093026.pdf#page=53) | Row 1,372 of the September 30, 2026 edition lists Candahug, Palo and the same hospital landline. |

The [PhilHealth directory](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/)
links to the September edition. The partial download included the
edition date on page 1 and the hospital row on page 53. The February link returned
HTTP 404 and the provincial server returned HTTP 403. The review used
indexed PDF text for those two documents. The provincial file path includes
April 2026, but the publication date remains unconfirmed. Neither landline
was tested. Keep the emergency room number separate from general enquiries.

Ask the hospital to confirm the street address, barangay and public
entrances for emergency and outpatient care. Neither listing establishes
a route, clinic hours, emergency service hours or wheelchair access.
Do not assume the provincial hospital handles Municipal Health Office visits.

## Tacuranga Barangay Hall

Barangay Tacuranga published [PhilGEPS notice 13316539](https://notices.philgeps.gov.ph/GEPSNONPILOT/Tender/PrintableBidNoticeAbstractUI.aspx?refid=13316539)
on October 30, 2026. Items 5 and 8 identify the barangay hall in
Tacuranga, Palo, Leyte as the place to collect bid documents and attend
the November 6 bid opening. Items 4 and 5 give Monday through Friday,
8 a.m. to 5 p.m., for those documents only.

The procurement contact lists Provincial Road and
`barangaytacuranga7@gmail.com`. That address does not establish which
road leads to the hall entrance. Confirm whether the
barangay accepts general enquiries there. No public hall phone, street
address, visitor route, regular service hours or accessible entrance was
confirmed. The [location schema](../../src/lib/schemas/location.ts) has no
barangay hall category. Add a category before entering a hall record.

## Other records checked on December 26, 2026

OpenStreetMap contributors mapped [Tacuranga Barangay Hall](https://www.openstreetmap.org/way/245204185).
The [Overpass `out center` option](https://wiki.openstreetmap.org/wiki/Overpass_API/Overpass_QL)
returns the midpoint of the building's bounding box. It gives no entrance
location or measured accuracy. The [Palo Municipal Hall outline](https://www.openstreetmap.org/way/104951146)
does not locate the Budget Office in the Municipal Annex Building.
[OpenStreetMap's reuse terms](https://www.openstreetmap.org/copyright)
require attribution under the Open Database License 1.0.

PhilHealth lists a separate facility, Palo One Stop Health Shop, in Luntad.
See [row 305 on page 12 of the August 31, 2026 outpatient list](https://www.philhealth.gov.ph/partners/providers/facilities/contracted/specializedoutpatient-contractedlist_083126.pdf#page=12)
and [row 3066 on page 132 of the November 30, 2026 YAKAP list](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/YAKAP.pdf#page=132).
Neither entry resolves the Leyte Provincial Hospital address or establishes
that the health shop occupies the building mapped as
[Palo Rural Health Unit](https://www.openstreetmap.org/way/104951138).

## Coordinates and reuse

The 2024 notice identifies an intersection and floor. The hospital
directories agree only on the municipality, and the hall notice gives
only the barangay. None of these notices or directories supplies
coordinates, measured accuracy or
permission to reuse a point. Leave latitude and longitude unset for all
three locations.

No source confirms accessible parking or a step-free route at any of the
three locations. Omit personal mobile numbers and link to the records
instead of copying the directories.
PhilGEPS reserves rights on the notices. Before adding a pin, record who
supplied the point, what it marks, when it was measured, its accuracy and
the terms for reuse and attribution. Check the point against the entrance
or building named by the source.

The [barangay outlines](../data-sources.md#palo-barangay-outlines) date
to February 9, 2018. April 1, 2024 was the review date.
The OCHA archive credits NAMRIA and PSA under CC BY 3.0 IGO. That license
covers the outlines and their extracts. The [population records](../../src/content/barangays.yaml)
use the July 1, 2024 census. Neither a polygon center nor a population
count identifies an entrance or resolves the hospital address.

## Independent review and recheck

Ask the [data and verification lead](../team.md), `@Zyxavy`, to recheck
the locations by March 26, 2027 or sooner if a facility reports a move or
correction. No reviewer has signed off. A team member who did not compile
these notes should compare each source with current visitor information.
Record the reviewer's handle and check date for each location.

Keep each candidate at `needs_confirmation` until that check. Once a
reviewer confirms an address or written route, list it without a pin.
If a destination moves, withdraw the stale location and check its office
and guide links before restoring it.
