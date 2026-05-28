# Repository Guidelines

## Project Structure & Module Organization
`docs/requirements.md` is the current source of truth for product scope, UI behavior, and release expectations. The implementation target is a static HTML deployment built with Vue. As code is added, keep runtime code in `src/`, reusable UI in `src/components/`, text-processing logic in `src/utils/`, and static assets in `public/`. Place tests either next to the feature in `src/**/__tests__/` or in a top-level `tests/` directory for broader coverage.

## Build, Test, and Development Commands
This checkout does not yet include a `package.json`, so no project scripts are committed today. When scaffolding the app, expose a standard npm workflow:

- `npm install` installs dependencies.
- `npm run dev` starts the local Vue development server.
- `npm run build` creates the static production bundle.
- `npm run test` runs the automated test suite.

If you use Codex CLI helpers locally, prefer `rtk npm run build` style commands.

## Coding Style & Naming Conventions
Use 2-space indentation for Vue, JavaScript or TypeScript, HTML, and CSS. Name Vue components in PascalCase, for example `FilterLogPanel.vue`. Use camelCase for utilities and composables, for example `removeContainedTerms` or `useDelimiterParser`. Keep functions focused on one responsibility, avoid duplicated filtering logic, and add clear comments around non-obvious rules. The requirements document explicitly asks for detailed code comments and a polished Apple-inspired UI.

## Testing Guidelines
No test framework is configured yet, so add one with the first executable code. Cover every exported filtering function plus edge cases such as empty input, repeated terms, custom delimiters, and cross-list containment. Target at least 80% coverage. Name unit tests after the subject under test, for example `removeContainedTerms.spec.ts`.

## Commit & Pull Request Guidelines
Git history is not available in this workspace, so use Conventional Commit subjects such as `feat:`, `fix:`, and `docs:` until the repository establishes a different pattern. Include a short changelog-style summary in each PR because `docs/requirements.md` requires change tracking. PRs should link the relevant requirement item, summarize behavior changes, include screenshots for UI updates, and list the commands used for verification.
