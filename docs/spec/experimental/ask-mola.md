# Ask Mola — a guide to BetterPalo services

**Proposed for a v3 experiment · December 20, 2026**

A resident should be able to describe an errand in their own words, find the
right published guide and check what to bring before leaving home.

Keep the [v2 release checklist](../../roadmap.md#v2-release-checklist) focused
on verification. Review the character now. Decide on a public pilot separately
in [release planning](https://github.com/BetterPalo/BetterPalo/issues/104).
Chat introduces remote processing, recurring costs and the risk of sending a
resident on a wasted trip. Neither the mascot nor the pilot blocks a release.

## Meet Mola

![Mola, a smiling rice ball in a blue bowl of coconut milk, waves. Smaller poses show Mola thinking, reading a guide and smiling.](mola.png)

*AI-generated concept for resident review. Create lightweight production
assets separately.*

Mola takes its name and shape from **molabola**, a dish Palo families traditionally
prepare on Good Friday. Cooks roll glutinous rice dough into balls and simmer
them in coconut milk with sugar and ginger. The town celebrates the dish at
its [Ultimate Molabola Festival](https://pia.gov.ph/features/molabola-an-enduring-holy-week-delicacy-in-palo-leyte/).

The slightly uneven rice ball, its two companions and the milk at the rim
make the dish recognizable. The bowl uses BetterPalo’s [flag blue and sun
yellow](../../../DESIGN.md). The zigzag is a design accent. Keep the bowl
in every pose, including the small icon.

- Show Palo residents the artwork without a caption. Ask what dish they see
  and whether using a Holy Week food as a year-round guide feels appropriate.
  Revisit the concept if people miss the reference or find it disrespectful.
- Test a simplified 40px bowl and a larger waving pose on a phone. Keep the
  label visible. Avoid municipal seals and any suggestion of LGU endorsement.
- Use the curious expression for clarification. Reserve the smile for finding
  a guide. Never imply that a request was approved. Omit Mola on emergency
  pages and in printed checklists.
- Start with static artwork. Give decorative images empty alt text. Convey
  every state in words. Review asset provenance and licensing before release.

## What a resident sees

Offer **Ask Mola** / **Tanungin si Mola** beside search on service pages.
Open only on request. Keep search and direct guide links visible throughout.
Explain before sending that Mola is an unofficial AI guide, questions go to
Cloudflare, and residents should leave out names, IDs and contact details.
Never forward an existing search automatically.

> **Resident** — Ano ang kailangan para sa cedula?
>
> **Mola** — Para sa sarili mo o para sa isang korporasyon?
>
> **Resident** — Para sa sarili ko.
>
> **Mola** — Magdala ng anumang ID na inisyu ng gobyerno. Pumunta sa
> Office of the Municipal Treasurer.
>
> **Tingnan ang buong gabay** · Citizen’s Charter 2026, 2nd edition,
> pp. 225–227, 255 · Verified November 20, 2026

This [cedula example](../../../src/content/services/cedula.yaml) uses a
choice between two published applicant types. Show the guide, official
source, verification date and correction link with each answer. If a detail
is missing, say which detail could not be verified and link to the listed
office. Never infer that a missing fee means a service is free.

## Pilot design

1. **Build the reference data.** Export only guides that pass the existing
   [publication rules](../../data-sources.md). Include stable IDs, localized
   titles, reviewed aliases, applicant conditions, requirements, fees, times,
   office and source metadata. Rebuild with the site and drop withdrawn guides.
2. **Establish a baseline.** Test local search and a simple alias lookup on
   the same questions. Shortlist likely guides locally. Give residents a
   useful guide list even if the AI service is unavailable.
3. **Test intent matching.** Add a Worker entry point and a
   [Workers AI binding](https://developers.cloudflare.com/workers-ai/configuration/bindings/)
   behind a disabled-by-default switch. Document the runtime and binding
   decisions in [ADRs](../../decisions/README.md). Keep Astro output static.
   Accept a bounded POST to `/api/chat` with the question, locale and candidate
   IDs. Validate IDs against the published snapshot on the server.
4. **Keep answers verifiable.** Ask the model to select a candidate ID,
   requested field and applicable applicant type, or return no match.
   Validate the selection. Render facts and links from the matching record
   using reviewed templates. Ask for a choice when conditions differ.
   Invalid selections, missing evidence and timeouts fall back to search.
   Never display raw model output or model-generated URLs.
5. **Keep the pilot narrow.** English and Filipino service guides only.
   Mark source-language text clearly. Defer Waray until native speakers can
   review it. Exclude document uploads, applications, eligibility decisions,
   payments, emergency advice, live status and persistent chat history.

## Before public testing

- Review Cloudflare processing, retention and logging with the privacy
  maintainer. Update both privacy pages. Keep messages out of URLs, analytics,
  application logs and caches. Use no-store responses and exclude chat from
  offline caching. Clear in-memory context when the panel closes.
- Enforce input and output limits, request throttling and a daily usage cap.
  Record the model, [pricing](https://developers.cloudflare.com/workers-ai/pricing/),
  approved budget and responsible maintainer before enabling the endpoint.
  Test disabling inference server-side while leaving static guides available.
- Check keyboard operation, focus return, screen reader announcements and
  360px layouts in both languages. Load chat only on demand. With scripts
  disabled, a lost connection or exhausted quota, keep available guides
  readable and explain the fallback where the panel is open.

## Go or stop

Use at least 40 reviewed questions split evenly between English and Filipino.
Include paraphrases, ambiguous applicants, unsupported fees, attempts to
override instructions and unpublished records. Record expected guide, field,
conditions and acceptable fallback before testing.

| Check | Proposed pilot threshold |
| --- | --- |
| Finding the right guide | Beat the local baseline on answerable questions overall, with no regression in either language |
| Factual integrity | Every displayed fact matches the applicable published field and every citation resolves |
| Uncertainty | All ambiguous or unsupported cases ask for clarification or fall back safely |
| Resilience | Offline, timeout, invalid response, rate limit and shutdown tests preserve guide access |

Publish aggregate results and a maintainer decision in the tracking issue.
If search performs as well, keep the simpler guide finder. If a wrong fee,
requirement or source reaches residents, disable chat, add the case to the
test set and rerun the checks before restoring it.
