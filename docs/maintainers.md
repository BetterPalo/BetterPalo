# Maintainers

How the repository is administered. These are GitHub and Cloudflare settings,
documented here because they cannot be stored in the repo. People and roles
are listed in [team.md](team.md).

## Who merges

- **Project lead** (`@Zyxavy`): reviews and merges into `main`.
- **Second reviewer** (`@STR4T-coder`): the default optional second approval on
  charter, licence, governance, and data-policy changes, and the default
  second checker of the lead's data.
- **Backup maintainer** (`@STR4T-coder`): merges into `main` when the lead is
  away. This is the same person as the second reviewer.

No one else merges into `main`.

## Branch protection (`main`)

- Require a pull request before merging.
- Require at least one approval for every change, including license, charter,
  governance, and data-policy changes (ADR 0016). If a ruleset still asks for
  two on those paths, lower it to one.
- Require review from code owners (see `.github/CODEOWNERS`).
- Dismiss stale approvals when new commits are pushed.
- Require conversation resolution before merging.
- Require status checks to pass and the branch to be up to date: `ci`
  (CI/CD workflow) and `docs` (Docs workflow). Both always run. `ci` fails if any CI/CD
  job failed or was cancelled. The jobs it summarises (`quality`, `audit`,
  `build`, `e2e`, `lighthouse`) are skipped on documentation-only changes, so they must
  not be required themselves.
- Restrict who can update `main` to the project lead (`@Zyxavy`) and the
  backup maintainer (`@STR4T-coder`).
- Block force pushes and deletions.
- Only repository administrators can bypass the above rules. The bypass is
  for emergencies: a broken required check that blocks every merge, or a fix
  production needs before CI can finish. Everything else goes through a pull
  request, including the lead's own changes. After a bypass, say what was
  pushed and why in the team channel, and open a pull request for anything that
  still needs review.

The ruleset that enforces this is called `protect-main`. Required status checks
are set on the ruleset, not in the repository's legacy branch protection, and
a new check can only be added once its workflow has run at least once. Adding
them needs organisation-owner rights. The command below fetches the live
ruleset and changes only what we intend, so the bypass list and any other
current settings are kept. It also enforces squash merge only
([ADR 0004](decisions/0004-trunk-based-development-and-squash-merge.md)) and
conversation resolution, and pins the checks to GitHub Actions (app ID 15368).
The lead applied it on 2026-11-11. Run it again only to change the required
checks, and never name a check before its workflow is on `main`: a required
check that never reports blocks every pull request. It needs only `gh`, which
has `jq` built in.

```sh
# Project lead (organisation owner) only.
id=$(gh api repos/BetterPalo/BetterPalo/rulesets \
  --jq '.[] | select(.name == "protect-main") | .id')

# Keep a copy to restore with: gh api --method PUT ... --input protect-main.backup.json
gh api "repos/BetterPalo/BetterPalo/rulesets/$id" > protect-main.backup.json

gh api "repos/BetterPalo/BetterPalo/rulesets/$id" --jq '
  {name, target, enforcement, conditions, bypass_actors,
   rules: (
     [.rules[] | select(.type != "required_status_checks")
       | if .type == "pull_request" then
           .parameters.allowed_merge_methods = ["squash"]
           | .parameters.required_review_thread_resolution = true
         else . end]
     + [{type: "required_status_checks", parameters: {
           strict_required_status_checks_policy: true,
           required_status_checks: [
             {context: "ci", integration_id: 15368},
             {context: "docs", integration_id: 15368}
           ]}}]
   )}' > protect-main.new.json

# Read protect-main.new.json, then apply it.
gh api --method PUT "repos/BetterPalo/BetterPalo/rulesets/$id" \
  --input protect-main.new.json
```

Keep both JSON files out of the repository.

## Continuous integration

`.github/workflows/ci-cd.yml` runs on every pull request and on `main`. The
heavy jobs are skipped when every changed file is documentation (`docs/**`, a
top-level `.md` file, or a `.md` file under `.github/`); any other change,
including configuration, runs them all. The `ci`
job always runs and reports the combined result, so the required check never
hangs and never passes when a test failed. All jobs share Node.js and pnpm with
`.github/actions/setup`, which reads `.nvmrc` and the `packageManager` field.

| Job | What it does | Runs when |
| --- | --- | --- |
| `changes` | Reports whether anything besides documentation changed | always |
| `quality` | `format:check`, `lint`, `check`, `test` | not docs-only |
| `audit` | `pnpm audit --prod --audit-level=high`: production dependencies only, high or critical advisories only | not docs-only |
| `build` | `build`, then uploads `dist/` for the next jobs | not docs-only |
| `e2e` | Playwright against the uploaded `dist/`, Chromium only; waits for `quality` and `build` | not docs-only |
| `lighthouse` | Lighthouse CI against ADR 0010's performance budget; waits for `quality` and `build` | not docs-only |
| `ci` | Fails if any job above failed or was cancelled (required check) | always |
| `deploy` | Deploys `dist/` to production; waits for `ci` only (gated on `DEPLOY_ENABLED`) | push or manual run on `main`, not docs-only |

- `quality` and `build` run side by side. `e2e` and `lighthouse` start only
  after both pass, so a type error or a failing test never spends time in the
  browser jobs.
- The workflow can be started by hand from the **Actions** tab (**Run
  workflow**). A manual run always runs every job, and on `main` it also
  deploys. Use it when a merge to `main` did not start a run.
- A pull request push cancels the run already in progress for that branch.
  Runs on `main` are never cancelled.
- `e2e` uploads `playwright-report/` and `test-results/` when a test fails;
  `lighthouse` uploads `.lighthouseci/` on every run. Both are kept for seven
  days under the run's **Artifacts**.
- Lighthouse serves the uploaded `dist/` with its own static server, so it makes
  no network calls to Cloudflare and needs no secrets. It checks `/` and
  `/fil/`, with one run per page on a pull request and three on `main` (the
  median of three is asserted, and it gates the deploy). The budgets are the
  same in both cases.
- The JavaScript budget in `lighthouserc.json` covers `/` and `/fil/` only. It
  is a target of under 50 KB and only warns above that. A pull request that
  adds an island to either page must raise `resource-summary:script:size` to
  ADR 0010's island budget in the same change.
- No job needs a repository secret. `permissions` is `contents: read`.
- Workflow changes need `@Rurur8` as first reviewer and `@STR4T-coder` as
  second reviewer; the project lead merges.

## Dependency updates

Renovate (`renovate.json` at the repository root) runs weekly, before 06:00 on
Monday, Asia/Manila time.

- Minor and patch updates arrive as one grouped pull request.
- Node.js, pnpm, Astro, React, and TypeScript majors wait on the Dependency
  Dashboard until someone approves them, then arrive as one grouped pull
  request. See ADR 0010's tooling table.
- Security advisories open their own pull request as soon as Renovate sees
  them, outside the weekly schedule.
- New versions must be at least three days old before Renovate proposes them.
- The labels `major` and `security` must exist in the repository; Renovate
  applies them and cannot create them. Create them once under **Issues** →
  **Labels**.
- Renovate needs the Renovate GitHub App installed on the repository, with
  access to this repository only. It needs no repository secret.

## Merge rules

- Squash merge only ([ADR 0004](decisions/0004-trunk-based-development-and-squash-merge.md)).
  The pull request title becomes the commit subject on `main`, so it should
  follow the conventional commit format in
  [labels.md](labels.md#conventional-commits). Nothing checks it automatically,
  so fix a bad title before merging.
- Merge commits and rebase merges are turned off in the repository settings.
- Contributors do not merge their own pull requests. Maintainers do not merge
  their own pull requests without an approval.
- Delete the branch after merge (automatic).

## Repository access

- Core team members are in the `core` team with **Write** on the repository,
  so they can push branches without forking.
- The second reviewer has **Maintain** on the repository.
- The project lead is an organisation **Owner**.

## Deploying

Production is deployed by the `deploy` job in `.github/workflows/ci-cd.yml`,
not by Cloudflare Workers Builds ([ADR 0012](decisions/0012-deploy-after-ci.md)).

- A merge to `main` starts the `CI/CD` workflow. When `quality`, `audit`, `build`, `e2e`,
  and `lighthouse` pass in that same run, the `deploy` job downloads the `site`
  artifact and runs `pnpm exec wrangler deploy` against the `production`
  environment. The bytes CI tested are the bytes that deploy.
- The job is skipped until someone sets the repository variable
  `DEPLOY_ENABLED` to `true`. Leave it unset while the Cloudflare setup below is
  incomplete.
- After the deploy, `pnpm smoke` checks `https://betterpalo.betterpalogov.workers.dev`:
  `/` and `/fil/`, the stylesheet and its immutable cache header, `robots.txt`,
  the sitemap, the favicon, the security headers from `public/_headers`, and the
  custom 404. It retries for about 30 seconds before failing.
- Two merges in a row queue instead of overlapping; a deploy in progress is not
  cancelled.
- Before deploying, the job records the version that is live. If the smoke test
  fails, it waits 30 seconds and checks again, so one network blip does not undo
  a good deploy. A second failure rolls production back to the recorded version
  with `wrangler rollback`, checks that the old version is healthy, and still
  fails the run so nobody mistakes it for a good deploy. If the live version
  could not be read (the very first deploy, or a Cloudflare API error), the job
  warns and does not roll back. Roll back by hand from the `deploy` job's
  summary in the CI/CD run, or with:

  ```sh
  pnpm exec wrangler deployments list
  pnpm exec wrangler rollback <version-id>
  ```

- Pull request previews still come from Cloudflare Workers Builds. They are not
  production deploys.

### Cloudflare setup for deploys

Only a repository administrator can do this, once:

1. Create the `production` environment under **Settings** → **Environments**.
   Under **Deployment branches and tags**, allow `main` only. Add required
   reviewers if the project wants a human gate.
2. Create a Cloudflare API token scoped to **Workers Scripts: Edit** on the
   `betterpalo` Worker, and copy the account ID from the Cloudflare dashboard.
3. Add them as **environment secrets** of `production`: `CLOUDFLARE_API_TOKEN`
   and `CLOUDFLARE_ACCOUNT_ID`. Do not add them as repository secrets;
   environment secrets reach only the deploy job.
4. In Cloudflare, open the `betterpalo` Worker's **Builds** settings and stop it
   from deploying the production branch. Keep builds for pull request branches.
   Workers Builds cannot wait for GitHub checks, which is why production moved.
5. Set the repository variable `DEPLOY_ENABLED` to `true` and merge a trivial
   change to confirm the first deploy.

When the domain is registered, set the repository variable `PRODUCTION_URL` to
the new address. The `deploy` job, the environment link, and the smoke test
all follow it.

Rotate `CLOUDFLARE_API_TOKEN` the same day a member with access to it leaves the
team.

## Monitoring

The [Monitor workflow](https://github.com/BetterPalo/BetterPalo/actions/workflows/monitor.yml)
requests a check at minute 17 of each hour. It runs the same smoke test as
the deploy job against `PRODUCTION_URL`. GitHub can
[delay or drop scheduled work](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows).
A missed run cannot open an incident.

During December 13 through 19, 2026 UTC, all 22 scheduled production checks
passed. The median interval between checks was six hours. The longest gap
ran from [December 14 at 22:35 UTC](https://github.com/BetterPalo/BetterPalo/actions/runs/49410172546)
to [December 15 at 16:48 UTC](https://github.com/BetterPalo/BetterPalo/actions/runs/49593914860).
The run history gives no evidence of availability between checks.

### Check coverage

1. Open **Actions > Monitor** and filter by the **schedule** event.
2. Compare the start times of successive **Check production** steps. Exclude
   manual runs and skipped steps. If the step skipped, check the repository
   variable `PRODUCTION_URL`. A run can pass without testing a site.
3. For a fresh result, choose **Run workflow** on `main` and inspect **Check
   production**. Record repeated gaps in [#11](https://github.com/BetterPalo/BetterPalo/issues/11).
   If the team needs a maximum detection interval, use an independent uptime
   check that can alert when this workflow stops running.

### Incident handling

- A failure opens a GitHub issue titled "Production smoke test failed", or adds
  a comment to the one already open. The issue carries the run link and the
  rollback commands.
- The issue is labelled `incident`, assigned to the infrastructure members, and
  closed automatically when the check passes again.
- The check covers both languages, the stylesheet and its cache header,
  `robots.txt`, the sitemap, the favicon, the security headers, and the custom
  404.
- A failed deploy opens its own `incident` issue, "Production deploy failed",
  assigned to the infrastructure members and `@Zyxavy`. Close it by hand once a
  deploy succeeds. See "Who gets told, and where" in `docs/architecture.md`.

### Cloudflare Web Analytics

Keep activation on hold pending the [privacy review](https://github.com/BetterPalo/BetterPalo/issues/115).
The repository includes no analytics beacon. Only a maintainer with dashboard
access can confirm whether Cloudflare injects one or retains traffic data.

1. Check the production hostname in Cloudflare Web Analytics. Record the
   setting, data collected, access and retention in #115 without account
   identifiers or tokens.
2. Compare a fresh browser session with both privacy pages. Check requests
   and storage before and after loading the map. Report any discrepancy.
3. Record approval or deferral in [#11](https://github.com/BetterPalo/BetterPalo/issues/11).
   Before enabling analytics, update both disclosures. After activation,
   verify page views, network requests and cookie behavior on the live site.

## Cloudflare

- The account belongs to the project address `betterpalogov@gmail.com`, with
  the project lead as Super Administrator and two-factor authentication on.
- The infrastructure members (`@Rurur8` and `@STR4T-coder`) are invited as
  **Administrators**, each with their own login and two-factor authentication. The project Gmail password is not shared.
- Cloudflare Workers hosts the site and Workers Builds builds the pull request
  previews. Production deploys run from GitHub Actions after CI
  (see [Deploying](#deploying)). Nobody deploys from a laptop.
- The Cloudflare GitHub app is installed on the organisation for this
  repository only.
- Domain and DNS changes are made only by the project lead or the
  infrastructure members.
- Remove a member's access the same day they leave the team.

## Owner roles

- Maintainers: triage, review, merge, release.
- Area leads (see [team.md](team.md)): first review in their area through
  `CODEOWNERS`.

## Project board

The Kanban is the org project at [https://github.com/orgs/BetterPalo/projects/3](https://github.com/orgs/BetterPalo/projects/3).
Move cards by hand as work progresses:

| Event | Status |
| --- | --- |
| New idea or unscheduled issue | Backlog |
| Issue is clear and someone can start | Ready |
| Work has started, or a pull request is a draft | In progress |
| Pull request is open and ready for review | In review |
| Pull request merged, or issue closed | Done |

You can also turn on the project's built-in workflows (project menu, then
Workflows) to add new issues and pull requests automatically and to set Done
when they close. They need no token or repository secret.
