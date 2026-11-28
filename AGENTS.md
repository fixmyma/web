# Agent instructions

These instructions apply to this repository. Explicit instructions for the current task take precedence. Read this file and the affected project files before editing.

## Language

- Use English for repository and organization documentation, agent instructions, code comments, commit messages, and pull requests.
- Keep the Mannheim-facing app UI in clear German. Preserve proper names and exact UI labels when quoting them in documentation.

## Project

FixMyMA helps people describe damage in Mannheim, find a verified reporting route, and prepare a message to forward themselves.

- Stack: React, TypeScript, Vite, Tailwind CSS, Vitest, and Oxlint. Use npm and existing scripts. CI uses Node.js 24.
- Flow: category, location, description, preview, edit without data loss, and copy.
- Reference case: a broken glass pane in the shelter at the Waldhof Nord stop.
- There is no backend, persistent storage, or automatic delivery. Drafts live in React memory and are lost on reload. Add storage or delivery only when explicitly requested.
- Never invent contacts or responsibility. Verify new reporting routes against official sources and record the source and verification date. An official contact does not prove ownership or maintenance responsibility for an individual asset. Keep uncertainty visible.

## Git and review

- Check `git status` and the current branch before each task. Preserve unrelated local changes.
- Verify that author and committer use the contributor's intended identity. Never adopt another person's identity. Keep personal account settings and credentials out of tracked files.
- **Create a task branch before editing any file**, including documentation and configuration. Start from current `origin/main`: `git fetch origin`, then `git switch --no-track -c <branch> origin/main`.
- Use descriptive branch names with `feat/`, `fix/`, `test/`, `docs/`, `refactor/`, or `chore/`. Keep related follow-ups on the same task branch; never reuse a merged branch for new work.
- Never edit, commit, or push directly on `main`. Do not force-push, reset destructively, or bypass repository rules without an explicit request.
- **Present changes for review before committing. Commit only after explicit approval.** Use small, coherent Conventional Commits with English imperative descriptions, such as `feat: add live report preview`.
- Stage only changes within the approved scope. Keep dependencies and their lockfile together; keep each feature and its required styles together.
- Commit approval does not authorize pushes, PRs, or merges. Perform each action only within the requested scope.
- **Merge PRs only when explicitly requested**, after relevant checks pass. Retain branches unless deletion is requested.
- On the first push, set tracking with `git push -u origin <branch>`.

## Implementation

- Keep the existing setup and avoid unnecessary frameworks or dependencies.
- `src/App.tsx`, `src/components/`, and CSS handle UI and interaction.
- `src/report.ts` handles categories, validation, and report text; `src/contacts.ts` holds verified contacts; `src/routing.ts` handles matching; `src/clipboard.ts` handles copying and failure.
- Keep tests in `tests/`. Update `README.md` when commands, flow, or product limits change.
- Never commit credentials, private data, or local environment files. Update the lockfile when dependencies change.

## UI

- Prioritize mobile usability. Use navy text, blue primary actions, and muted green selection and confirmation. Keep large targets, visible keyboard focus, and associated error messages.
- Keep category, location, and description central. Avoid marketing hero sections and decorative cards.
- Live preview stays local, identifies incomplete inputs, and does not replace the full review before copying. Editing must preserve the draft.
- Explain clipboard failures and allow manual copying. Never claim delivery when only preparing or copying a message.
- Use short transitions to clarify interaction and respect `prefers-reduced-motion`. Avoid continuous or distracting animation.

## Checks

- Write tests with Vitest and TypeScript. Every `test` or `it` description must begin with `should`, including parameterized cases. `describe` does not need this prefix.
- **Write only necessary, meaningful tests** for changed behavior and relevant failures. Preserve useful coverage. Avoid tests that repeat implementation, assert trivial calculations or fixed values, or merely confirm their own mocks.
- Small, reversible UI or text changes may need only existing checks and focused browser verification. Add tests when they provide additional value, not to increase test counts or coverage.
- Before code, test, dependency, or CI commits, run `npm test`, `npm run lint`, and `npm run build`. The build also checks test types. Fix failures caused by the changes.
- For documentation-only changes, review the diff and run `git diff --check`; do not rerun builds unnecessarily.
- For UI changes, when browser access is available, check at 390 px and desktop: validation and focus, preview, editing, and clipboard success and failure. Logic tests do not replace browser checks.
- Report only checks actually performed and disclose relevant verification gaps.

## Pull requests and handoff

- Keep PR titles and descriptions in English. **Be brief and concrete:** state the goal, main changes, and actual validation. Mention relevant gaps without long file lists, commit histories, or test logs.
- At handoff, state what changed, the branch, relevant commit or PR links, checks, and remaining work. Distinguish local changes, commits, pushes, PR creation, and merging.
