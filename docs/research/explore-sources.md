# Explore Palo source research

Checked 12 December 2026. These are source leads and findings for the v2–v3
Explore Palo, map, and public-record work. A source link does not by itself
mean that its data are approved for publication or reuse.

## Map and barangay boundaries

### Basemap tile terms

- The [OpenStreetMap Foundation raster tile policy](https://operations.osmfoundation.org/policies/tiles/)
  applies to `tile.openstreetmap.org`. It requires clear map attribution, a
  valid web `Referer`, honoring HTTP cache headers (or at least seven days of
  caching), and prohibits bulk tile downloads/prefetching. Availability is
  best-effort with no SLA, and access may be blocked if use harms the service.
  OSM map data licensing and public tile-server use are separate questions.
- The [Protomaps Cloudflare R2 guide](https://docs.protomaps.com/pmtiles/cloud-storage)
  recommends R2 for PMTiles, with storage and per-request charges and no
  bandwidth fee. [Cloudflare deployment docs](https://docs.protomaps.com/deploy/cloudflare)
  describe a Worker-backed ZXY endpoint and example costs. These are
  architecture/pricing references, not a fixed BetterPalo quote; check current
  provider pricing and request estimates before enabling a production map.
- PMTiles is a packaging and serving format, not a data license. If an archive
  is built from OpenStreetMap data, preserve the OSM attribution and follow
  ODbL obligations described in the [OSMF legal FAQ](https://osmfoundation.org/wiki/Licence/Licence_and_Legal_FAQ).
  Record the archive's actual source data, generation date, and style/asset
  licenses too.

### Palo polygon service

An ArcGIS FeatureServer exposes layer 0 as **“Palo Barangay Boundary - NAMRIA”**:

- [Layer metadata](https://services1.arcgis.com/RTK5Unh1Z71JKIiR/ArcGIS/rest/services/Leyte_Initial_Hazard_Mapping/FeatureServer/0)
- [Service layer list](https://services1.arcgis.com/RTK5Unh1Z71JKIiR/ArcGIS/rest/services/Leyte_Initial_Hazard_Mapping/FeatureServer/layers)
- [GeoJSON query endpoint](https://services1.arcgis.com/RTK5Unh1Z71JKIiR/ArcGIS/rest/services/Leyte_Initial_Hazard_Mapping/FeatureServer/0/query?where=1%3D1&outFields=*&f=geojson)

The layer metadata identifies polygon geometry, the `ADM4_EN` display field,
WGS 84 / EPSG:4326 coordinates, and GeoJSON as a supported query format. Its
extent is longitude 124.917141756787–125.024248559124 and latitude
11.1021680563108–11.2253225671828. Its description calls it a dataset of
Philippine barangays and its name attributes the layer to NAMRIA. However, the
metadata's copyright text is empty, the service has no overall copyright
statement, and no reuse license is stated. **Do not assume the hosted copy is
licensed for republication.** Treat it as a discovery/preview lead until terms
are verified. The service also contains Palo land-cover and hazard layers,
with their own attributed sources; these are not substitutes for municipal
administrative boundaries.

### Authoritative source and reuse path

- [NAMRIA Geoportal](https://www.geoportal.gov.ph/) is the national geospatial
  discovery and access route. NAMRIA's [Citizen's Charter](https://namria.gov.ph/jdownloads/Others/NAMRIA_Citizens_Charter.pdf#page=23)
  says the public can discover, download, or consume its geospatial services.
  The UN-GGIM [Philippines country report](https://ggim.un.org/country-reports/documents/Country_report_Philippines_12th_UNGGIM.pdf#page=11)
  explains that download access follows data-sharing agreements with the data
  producer/owner. The Geoportal reference to public access is not a blanket
  open license; check the specific layer's terms.
- For boundaries whose terms permit publication, the [OCHA Philippines
  Subnational Administrative Boundaries (COD-AB) dataset on HDX](https://data.humdata.org/dataset/cod-ab-phl)
  is a reusable route to NAMRIA/PSA-derived boundaries. The HDX dataset
  license is CC BY 3.0 IGO; retain attribution and its stated terms. Check the
  current release, administrative vintage, and inclusion of the desired Palo
  level-4 features before taking it as the chosen dataset. [Dataset catalog
  record](https://geodiscovery.uwm.edu/catalog/hdx-caf116df-f984-4deb-85ca-41b349d3f313)
  describes the source as NAMRIA and PSA and records the published COD-AB
  history. A [community conversion](https://github.com/faeldon/philippines-psgc-shapefiles)
  documents the same OCHA COD-AB provenance and CC BY-IGO terms; prefer the
  HDX source package for the actual data.
- [PSA Barangay ArcGIS service in GeoRiskPH](https://portal.georisk.gov.ph/arcgis/rest/services/PSA/Barangay/MapServer)
  is another official-source lead. Confirm its layer coverage and terms before
  export/reuse.
- [Republic Act 8293, section 176](https://officialgazette.gov.ph/1997/06/06/republic-act-no-8293/)
  states that no copyright subsists in a work of the Government of the
  Philippines, while prior approval is necessary for exploitation for profit.
  That rule does not settle the data-sharing terms on a third-party hosted
  service or any separate restrictions; record the agency and check the source
  terms. Do not imply BetterPalo owns government boundary data.
- For legal boundaries, the DENR Forest Management Bureau's
  [mapping guidebook](https://fmb.denr.gov.ph/8hYRe4PgGbUWAG/wp-content/uploads/2024/10/mapping-guidebook.pdf#page=36)
  says the LGU charter is the best source for an official LGU boundary and
  notes that NAMRIA published maps indicate political boundaries. The Local
  Government Code [RA 7160](https://officialgazette.gov.ph/1991/10/10/republic-act-no-7160/)
  describes how barangays are created or boundaries substantially altered.
  A polygon extract should be labeled with its source/vintage and not claimed
  as a legal adjudication of disputed boundaries.

### Map usage recommendation

The layer is technically usable for a prototype, but license/provenance is
unresolved. Keep the base map static/optional and use no boundary polygon in
production until its source, vintage, attribution, and reuse terms are recorded.
If a specific approved dataset is sourced from HDX, record the release date,
CC BY 3.0 IGO attribution, geometry processing, and any differences from the
NAMRIA-hosted Palo layer. Don't draw points from a town centroid or barangay
center and present them as an office location.

## Address and coordinate evidence

The [December 26, 2026 location review](map-location-review.md) checked the
Municipal Budget Office, Leyte Provincial Hospital and Tacuranga Barangay
Hall. The province places the hospital in Pawing. PhilHealth lists Candahug.
None of the three locations has a confirmed visitor entrance or coordinates
for a map pin.

| Place | Evidence | What it establishes | Coordinate status |
| --- | --- | --- | --- |
| Palo Municipal Building | [COMELEC 2025 Leyte canvassing venues](https://www.comelec.gov.ph/php-tpls-attachments/2025NLE/2025NLEListOfCanvassers/LEYTE.pdf#page=1) | Palo MBOC venue: “Function Hall, 2nd Floor, Municipal Building, Palo, Leyte.” | No coordinate in source. Does not state the BPLO counter address. |
| Business Permits and Licensing Office | The municipality's [2026 Citizen's Charter](http://210.213.142.34/home/homepage_data/pdf_chart/20260512/20260512.pdf), as already inventoried in `docs/data-sources.md` and `docs/research/citizens-charter-2026-inventory.md` | Service is handled by BPLO; existing project notes say the charter gives no street address. | No coordinate verified. Use text-only or omit directions until an office-specific location is evidenced. |
| MacArthur Landing Memorial | [DICT eTourism destination page](https://etourism.e.gov.ph/places/macarthur-landing-memorial) and [heritage list](https://etourism.e.gov.ph/explore/heritage) | Official national tourism listing; heritage page places it at Red Beach, Barangay Candahug, Palo, Leyte. | No coordinates in the listing. A [third-party memorial register](https://server.uswarmemorials.org/html/site_details.php?SiteID=1449) reports 11.171985, 125.012217, but this is secondary evidence; do not publish as verified without another authoritative check. |
| Provincial Government Complex, Candahug | [DICT GovNet locations list](https://cms-cdn.e.gov.ph/DICT/pdf/Annex-C-GovNet-Sites.pdf#page=11) | Multiple regional government offices are listed at the Leyte Government Center / Government Center, Candahug, Palo, Leyte 6501. | Address supports government complex existence, not coordinates of a specific office. |

No authoritative coordinate evidence was found for the municipal BPLO, health
office, or health facilities in this search. Existing municipal descriptions
and phone numbers are not location evidence. Do not turn a barangay center,
town centroid, commercial map pin, or text geocode into a verified office pin.

## Public records and governance sources

- [COA Palo Compliance Audit Report 2025](https://www.coa.gov.ph/wpfd_file/palo-compliance-audit-report-2025/)
  is a municipality-specific official audit record. It is a management letter
  on Palo's LDRRMF allocation and alignment with its LDRRM Plan for calendar
  year 2025. Link the report itself and label the period/audit scope; it is
  not a general rating of municipal performance.
- [COA Annual Audit Reports](https://www.coa.gov.ph/reports/annual-audit-reports/)
  provides annual audit reports for LGUs and describes password-protected
  formats. [COA audit agency index](https://www.coa.gov.ph/reports/audit-agencies/)
  lists the local government audit agencies by year, including 2024. These
  are the starting indexes for the Municipality of Palo's broader financial
  audit record.
- [COA Local Government Units compliance audit reports](https://www.coa.gov.ph/reports/compliance-audit-reports/local-government-units/)
  lists audit topics and years for LDRRMF, Special Education Fund, and 20%
  Development Fund. Use the report for the relevant topic and year; don't
  infer that a missing entry means no audit.
- The [DILG Province of Leyte Palo profile](https://sites.google.com/view/dilg-province-of-leyte/lgus/palo)
  is an official DILG directory lead for municipality profile fields. It has
  no visible update date in the existing project notes, so check freshness
  before publishing names or contacts.
- The [DILG Region VIII 2024 annual report](https://region8.dilg.gov.ph/wp-content/uploads/2025/10/1.-ANNUAL-REPORT-2024.pdf#page=25)
  reports 53 Eastern Visayas SGLG recipients, but the cited section does not
  identify Palo as an awardee. Do not claim a Palo award from the regional
  total. DILG's general [SGLG program page](https://ncr.dilg.gov.ph/programs/)
  describes the program, not Palo's results.
- [PSA Region VIII](https://rsso08.psa.gov.ph/rsso08/leyte/all-releases)
  is the official source directory for Leyte statistics. The project already
  records the 2024 Palo population release and its publication date in
  `docs/data-sources.md`; use that release for demographic claims, not a map
  layer's area field.

## Follow-up needed before publishing a polygon or office pin

1. Select one boundary dataset and record exact edition/date, origin agency,
   license/terms, attribution, CRS, and processing steps.
2. Compare its Palo barangay names/codes with the current PSA PSGC and record
   any unmatched or changed entries.
3. For each office point, require a source that explicitly identifies that
   office/building and location, plus a verification date. Until then, publish
   a source-backed textual destination only, or omit directions.
