---
title: BPLS online test
---

For #85. The business permit guide links the online channel
`https://bpbc4.ibpls.com/paloleyte/`, but only account sign-up has been tested.
This needs someone with a real business renewing or applying.

## Steps

Note the date, browser and phone or computer. At each step, write whether it
worked online, and if not, what the site asked for.

1. Open the link from the business permit guide. Does it load?
2. Sign up or log in.
3. Start a renewal (or a new application).
4. Upload the requirements. Which ones does it accept?
5. Does it show the assessment (fees)? Do they match the guide?
6. Can you pay online? Which methods?
7. Can you download or print the permit, or must you visit the office?

## Record

| Step | Worked online? | Notes |
| --- | --- | --- |

Do not record the business name, account details or receipts.

## After

- Update `application_channels` and `notes` in
  `src/content/services/business-permit.yaml` with what works online, and set
  `last_tested` to the test date.
- Update the BPLS caution in `docs/data-sources.md`.
- Also try `bpbc.ibpls.com/paloleyte/` once and note whether it still works.
