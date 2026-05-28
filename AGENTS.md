# Repository Guidelines

## Source Of Truth
- `docs/requirements.md` is the base source of truth for product scope, UI behavior, and release expectations.
- `docs/Interaction.md` is the incremental source of truth for user requests made during collaboration, especially follow-up adjustments, document inputs, and process constraints.
- If two docs conflict, use this priority:
  1. Latest explicit user request
  2. `docs/Interaction.md`
  3. `docs/requirements.md`
  4. `README.md`

## Interaction Recording Rules
- Record every substantive user request in `docs/Interaction.md` before implementing it.
- “Substantive user request” includes:
  - feature changes
  - UI/layout changes
  - documentation updates
  - workflow/process instructions
  - commit/versioning requirements
  - constraints or clarifications that change implementation
  - any input that references a document, such as `docs/*.md`, `README.md`, `AGENTS.md`, or changelog-related content
- Do not record pure continuation messages such as `继续`, `go on`, or `继续做`, unless they add a new constraint.
- When an older request was missed, backfill it into `docs/Interaction.md` as soon as discovered.

## Interaction Record Format
- Append one block per request.
- Use this structure:

```md
# YYYY-MM-DD HH:mm 要求
原始输入：
{用户原话或贴近原话的整理}

归一化要求：
- 要求 1
- 要求 2
```

- If a historical request is backfilled and the exact timestamp is unavailable, state this in the block body, for example: `补录：时间按会话顺序估算。`

## Project Structure
- Runtime application code lives in `src/`.
- Reusable Vue components live in `src/components/`.
- Text-processing and filtering logic lives in `src/utils/`.
- Tests live in `src/**/__tests__/`.
- Product requirements live in `docs/requirements.md`.
- Interaction history and follow-up requirements live in `docs/Interaction.md`.

## Build, Test, And Development Commands
- `rtk npm install` installs dependencies.
- `rtk npm run dev` starts the local Vue development server.
- `rtk npm run test` runs the Vitest suite with coverage.
- `rtk npm run build` runs type checking and creates the production bundle.

## Coding Style And Naming
- Use 2-space indentation for Vue, TypeScript, HTML, and CSS.
- Name Vue components in PascalCase, for example `FilterLogPanel.vue`.
- Name utilities in camelCase, for example `filterContainedTerms`.
- Keep filtering rules centralized in `src/utils/` instead of duplicating them inside components.
- Add detailed comments only where the rule or behavior is not obvious from code alone.
- Preserve the current polished, Apple-inspired visual direction unless the user asks to redesign it.

## Testing Guidelines
- Use Vitest for unit tests.
- Test every exported utility function.
- Cover edge cases such as empty input, duplicates, mixed delimiters, and cross-group containment.
- Keep coverage at or above 80%; current changes should not reduce it.
- After code changes, run `rtk npm run test` and `rtk npm run build`.

## Git And Change Management
- Use Conventional Commit subjects such as `feat:`, `fix:`, and `docs:`.
- Stage only files directly related to the current task.
- Do not stage generated directories such as `dist/`, `coverage/`, or dependency directories.
- Do not include unrelated user changes in a commit.
- When preparing a commit for a user-visible change, update `CHANGELOG.md`.

## Working Rules For Future Document Inputs
- Any new user input that changes requirements, rules, wording, documentation structure, or implementation expectations must first be appended to `docs/Interaction.md`.
- If the user asks to update `AGENTS.md`, `README.md`, `docs/requirements.md`, or any other project document, record that request before editing the file.
- If implementation reveals a requirement gap, do not silently invent a new rule in docs; only record explicit user instructions or clearly label a derived note as a normalized requirement.

## Delivery Checklist
- Confirm the latest user request is recorded in `docs/Interaction.md`.
- Keep `AGENTS.md`, `README.md`, and `CHANGELOG.md` aligned when relevant.
- Run tests and build after code changes.
- Report any uncommitted unrelated files left untouched.
