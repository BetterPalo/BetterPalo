---
title: Filipino review list
---

The [Filipino review](https://github.com/BetterPalo/BetterPalo/issues/59) is
deferred. A fluent Filipino reader can use this checklist when the review resumes.

## 1. Interface strings

The `fil` block in `src/i18n/ui.ts`, top to bottom. For each string, ask: does it
sound natural, is it the word residents use, and does it say the same thing as
the English? Pay most attention to:

- The notice bar on every page (`notice.*`), which says the site is unofficial.
- The home page (`home.*`), including the hotlines section.
- The guide page (`guide.*`), especially "what to bring", "fees" and "report a
  wrong detail".
- The search page (`search.*`). Keep `%n` and `%q`: the page swaps them for a
  number and the search words.
- Any `{placeholder}` in braces: keep it exactly as written.

Suggest changes as a pull request on `src/i18n/ui.ts`, or as comments on #59.

## 2. Words that change with the LGU type

`src/lib/lgu.ts`: "Bayan ng" or "Lungsod ng", and the words for the town hall
("munisipyo") and council. Check that they read well inside the sentences that
use them (ADR 0014).

## 3. Guide content on `/fil/`

Guides are shown in English on the Filipino pages, with a visible
`translation-pending` notice. Decide whether that stays for the launch or
whether some guides get translated. Record the decision on #33.

## 4. Keep these verbatim

Official office names, people's names, laws (for example "RA 9442"), and the
Charter's own wording in guides. See Translation in `CONTRIBUTING.md`.

## 5. On a phone

Open `/fil/`, `/fil/services/`, a `/fil/services/...` guide and `/fil/about/`
at 360 px wide. Note any word that wraps badly or text that overflows.
