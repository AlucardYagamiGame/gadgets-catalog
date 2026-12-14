# Decisions

The decision log. Keep it up to date.

## How to document a decision

Add a short entry for every significant decision: new endpoints, data model, storage, dependencies, folder structure. Newest first.

```markdown
### YYYY-MM-DD — Short title

- **Context:** What problem or requirement led to this decision?
- **Decision:** What did you choose?
- **Alternatives:** What else did you consider, and why not?
- **Consequences:** What becomes easier or harder?
```

## Decision log

### 2026-12-14 — Vitest for unit tests

- **Context:** The project had no tests, so logic errors in validation, filters and the cart could reach production unnoticed.
- **Decision:** Vitest 3 with jsdom. Tests sit next to the code as `*.test.ts`, shared test data lives in `src/mocks`. `npm run test` is part of `npm run check` and of the Lint workflow.
- **Alternatives:** Jest needs separate alias and transform setup. React Testing Library and Playwright are postponed until there are component and end-to-end tests.
- **Consequences:** Utilities and the cart store are checked on every pull request. UI and user flows are still tested by hand.

### 2026-12-14 — PR template filled from commits

- **Context:** PR descriptions were written by hand and often missed context.
- **Decision:** A template with four sections and a GitHub Actions workflow that fills the title and "What & Why" from commit messages when a PR is opened.
- **Alternatives:** GitHub Copilot summaries are started manually and need a paid plan. Generation through an external AI API was discussed but not adopted.
- **Consequences:** Commits need a body for the summary to be filled. The other sections are still written by hand. The template applies once it is in `main`.

### 2026-12-14 — Upgrade Vite to 6

- **Context:** CVE-2026-140097 lets an attacker read files and run code on a Vite dev server exposed to the network. Vite 5 has no patch.
- **Decision:** Upgrade from 5.4.21 to 6.4.6.
- **Alternatives:** Staying on 5 and never using `--host` relies on everyone remembering it. Vite 7 and 8 are bigger upgrades than the fix requires.
- **Consequences:** The vulnerability is closed. No source or config changes were needed.
