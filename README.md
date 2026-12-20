# BetterPalo

A community-run, unofficial portal that makes Palo's government information and public services easier to find, understand, and verify.

> **Live** on [Cloudflare Workers](https://betterpalo.betterpalogov.workers.dev/).
> The [December 12 release](docs/specs/implementation.md) added maps, offline
> guide reading and civic records. See the [release checks](docs/launch/readiness.md)
> for what still needs testing.

## Use this as a template for your own LGU

BetterPalo is a **template repository**. Click **Use this template** on GitHub to
start a portal for another municipality or city. It gives you:

- an Astro, TypeScript, and Tailwind static site that ships almost no JavaScript;
- a **verified-only service guide model** based on the Citizen's Charter layout
  that every Philippine LGU publishes under RA 11032: a guide is published only
  with a source, an edition, a verifier, and a verification date, and the build
  fails otherwise;
- English and Filipino routes, a sitemap, a 404 page, and Pagefind search;
- CI with unit, end-to-end, accessibility, and Lighthouse checks, a dependency
  audit, and a free deploy to Cloudflare Workers.

Start with [`pnpm init:lgu`](docs/adapt-for-your-lgu.md), which asks for your LGU's
values and writes them to one config file.

What you must replace is Palo's identity, figures, and text, and the project
documents about Palo. Everything you need to change is listed, file by file, in
[`docs/adapt-for-your-lgu.md`](docs/adapt-for-your-lgu.md).

Do not copy Palo's data, charter, or team documents as your own. They describe
Palo and are not facts about your LGU. See [Licenses](#licenses).

## Run it locally

You need Node.js (the version in [`.nvmrc`](.nvmrc)) and pnpm (the version in the
`packageManager` field of [`package.json`](package.json)).

```sh
pnpm install
pnpm dev          # http://localhost:4321
```

When adapting the template, remove Palo's service guides. The services page then
shows an empty state until you add a verified guide. Start with the
[service guide template](src/content/services/_template.yaml).

Before you open a pull request, run:

```sh
pnpm format && pnpm lint && pnpm check && pnpm test && pnpm build
```

Run `pnpm test:e2e` after changing a page or component, and `pnpm test:lighthouse`
after changing markup, styles, fonts, or scripts. The full set-up notes, including
Windows and WSL, are in [`CONTRIBUTING.md`](CONTRIBUTING.md#set-up).

## Deploy for free on Cloudflare

The site is plain static files, so it runs on the Cloudflare Workers free plan.
To publish a first version from your computer:

1. Create a free Cloudflare account.
2. In [`wrangler.jsonc`](wrangler.jsonc), change `name` to your own Worker name
   (`pnpm init:lgu` sets it for you).
3. Build the site: `pnpm build`.
4. Sign in: `pnpm exec wrangler login`.
5. Deploy: `pnpm exec wrangler deploy`. It prints your `workers.dev` address.
6. Put that address in `siteUrl` in [`src/config/lgu.ts`](src/config/lgu.ts), then
   build and deploy again. The sitemap and `robots.txt` are generated from it.

To deploy automatically from GitHub after every merge, follow
[Automatic deploys](docs/adapt-for-your-lgu.md#automatic-deploys-from-github). Set
`PRODUCTION_URL`; without it the deploy job stops and the monitor skips.

## What residents can use today

- 22 verified service guides covering where to go, what to bring, cost, and
  processing time.
- Offices and officials: elected officials, departments, what each does, where
  it is, and verified public contacts.
- About Palo and barangays: municipal profile, the 33-barangay list, and PSA
  2024 census figures labeled by census year.
- Hotlines and a tourism directory.
- Official resources and links to agencies that handle national services.
- Site basics: search (Pagefind), About, Accessibility, Contribute, Sitemap, an
  "unofficial" banner, and a "report a wrong detail" link.
- English and Filipino. Anything untranslated is marked `translation-pending`.
- Service checklists with QR codes that you can print or save as PDF.
- Offline reading for previously opened guides, with a saved date.
- A map with optional 2018 barangay boundaries and separate 2024 census figures.
- Transparency links, two council measures from one session, a historical
  procurement notice and a download of public legislation metadata.

## What comes next

The [roadmap](docs/roadmap.md) covers release checks, civic sources and the
next guide batches. Pick an [issue open for everyone](https://github.com/BetterPalo/BetterPalo/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22open%20for%20everyone%22)
and comment with the part you plan to take. See [how to contribute](CONTRIBUTING.md)
for verification and review requirements.

## Contact

Email <betterpalogov@gmail.com>. To report a wrong detail on the site, use the
data-correction issue form instead so the fix is tracked in public.

## Disclaimer

BetterPalo is community-run and unofficial. It is not affiliated with or endorsed by the Palo local government. Verify information with official sources. The project provides no warranty.

## Repository map

```text
src/         Astro site: content (service guide YAML), pages, layouts, schemas
public/      static files copied as is (_headers, favicon)
examples/    fictional sample guide, loaded only with SAMPLE_CONTENT=true
scripts/     smoke test, pnpm init:lgu, and the check that keeps the sample out of production
tests/       unit tests (Vitest) and end-to-end tests (Playwright)
docs/        charter, team, architecture, licensing, data sources, decisions
.github/     issue forms, pull request template, CI workflows, CODEOWNERS
LICENSES/    CC BY-SA 4.0 and CC0 1.0 legal texts
```

The stack is Astro, TypeScript, Tailwind CSS, and Cloudflare Workers; see
[`docs/architecture.md`](docs/architecture.md). Set-up steps are in
[`CONTRIBUTING.md`](CONTRIBUTING.md#set-up). The team and their roles are in
[`docs/team.md`](docs/team.md).

The docs are also published as a searchable site at
[betterpalo-betterpalo.docs7.io](https://betterpalo-betterpalo.docs7.io), built from
the `docs/` folder on every push to `main`.

## Licenses

| Artifact | License |
| --- | --- |
| Code, scripts, configuration, workflows | MIT |
| Site prose, documentation, translations, original images | CC BY-SA 4.0 |
| Structured data | CC0 1.0 |
| Third-party material | Not covered; see the data register |

See [`docs/licensing.md`](docs/licensing.md) for the full map and the mixed-file rule.

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and the [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). Data corrections are welcome through the issue forms.

## Data sources

See [`docs/data-sources.md`](docs/data-sources.md) for provenance and privacy rules.

## Decisions

See [`docs/decisions/README.md`](docs/decisions/README.md) for accepted and pending decisions.
