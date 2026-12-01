<!-- bmad:context -->
<!-- Created {{DATE}} from the CodeFoundry template. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## {{PROJECT_NAME}}

{{PROJECT_DESCRIPTION}}

Built with the CodeFoundry environment: Windows, PowerShell, VS Code, OpenCode / Claude Code, BMad Method. Planning and state live in `PROJECT-TRACKER.md`, `IMPLEMENTATION-PLAN.md`, `EXECUTION-GUIDE.md`, `PROJECT-COACH-SPECIFICATION-v1.1.md`.

## Policy

- Never read, display, copy, modify, or transmit credential values, tokens, private keys, or secrets stored in `.env` or equivalent files. Inspecting filenames and variable names is permitted when necessary without revealing values.
- Never expose tokens, passwords, keys, credentials, or other secrets in logs, terminal, reports, documentation, commits, or responses. Sanitize outputs before presenting them.
- Apply authorization levels A–D from `PROJECT-COACH-SPECIFICATION-v1.1.md` and `EXECUTION-GUIDE.md`. Critical or irreversible operations (commit, push, merge, PR, release, deploy, publication, deletion) require explicit human approval immediately before execution.
- Never commit credential files, secrets, or sensitive data. Do not send confidential information to external services, models, or APIs without authorization compatible with the risk level. On doubt about data exposure, stop and ask for guidance.
- Documentation and Git are the persistent memory; do not rely on conversation history as source of truth.
- Consult the actually installed BMad inventory and versioned instructions before using any skill, agent, or workflow. Do not assume compatibility from other versions.
- Delegate only when the native delegation tool is available and the task can be clearly scoped.

## Where things are

- Project tracker (state, decisions, checkpoints, next action): `PROJECT-TRACKER.md`
- Lifecycle plan (stages 0–6, gates G0–G6): `IMPLEMENTATION-PLAN.md`
- Operational procedures (session protocol, evidence, authorization): `EXECUTION-GUIDE.md`
- Project Coach contract (v1.1.0) and reference: `PROJECT-COACH-SPECIFICATION-v1.1.md`, `PROJECT-COACH.md`
- Quality standard (REQ/AC IDs, traceability): `QUALITY-ENGINEERING.md`; spec template: `docs/specs/SPEC-TEMPLATE.md`
- Living handbook (connections, config, troubleshooting): `docs/handbook/`
- BMad outputs: `_bmad-output/planning-artifacts/`, `_bmad-output/implementation-artifacts/`
- BMad installation: `_bmad/`, `.opencode/commands/`, `.agents/skills/`

## Running and verifying

- Sessions start at the repository root. PowerShell is the default terminal.
- Git branch: `main`.
- Quality gate: `npm run quality` (format:check + lint + typecheck + test). Same gate runs in `.husky/pre-commit` and in CI (`.github/workflows/ci.yml`).
- Coverage: `npm run test:coverage`. Tracker summary: `node scripts/project-summary.cjs`.
- Claude Code hooks (`.claude/settings.json`) run `scripts/hook-guard.js`: PreToolUse denies `.env` access and catastrophic commands, and asks for approval on commit/push/merge/deletions (Level D); PostToolUse formats only the edited file with Prettier. Rules are covered by `scripts/hook-guard.test.ts`.

## Conventions that differ from defaults

- Paths are Windows-style — agents must not assume Unix paths.
- BMad skills load via `@skills/<name>` in `.opencode/commands/` — not via global config.

<!-- /bmad:context -->
