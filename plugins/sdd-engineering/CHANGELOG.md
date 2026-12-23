# Changelog

## 1.1.0 - 2026-12-23

- `spec-creator` no longer finishes a spec until every requirement has an acceptance criterion, and shows a
  `## Requirement coverage` table.
- A plain "write me a spec" request is delegated to `spec-creator`.
- `spec-creator` and `implementation-planner` load the `security` and `mermaid-diagram` skills on demand
  (about 14 % lower median cost, see `docs/COST-BASELINE.md`).

## 1.0.0 - 2026-12-23

Initial release.

- Agents: `spec-creator`, `implementation-planner`, `implementer`, `plan-verifier`.
- Skills: `run-plan`, `workflow-retro`, `engineering-insights`.
- Works in any repository: layout, conventions and commands are read from the repository.
- Behaviour evals for spec writing, planning and a negative case.
