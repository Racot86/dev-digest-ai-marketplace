# architecture-review

A read-only reviewer that checks a change against your repository's architecture rules.

## Components

- Agent `architecture-review:architecture-reviewer` (model: sonnet). Reads `CLAUDE.md`,
  `AGENTS.md` and `docs/`, falls back to generic layering rules, and reports a PASS/FAIL table.
  Pass it the diff or list of changed files.

## Permissions

The agent's tools are `Read`, `Glob`, `Grep` only. It cannot edit files or run commands.

## Dependencies

`engineering-paved-path` ^1.0.0 (installed as a plugin dependency): the agent preloads its
`onion-architecture` and `frontend-architecture` skills.

## Install

```
/plugin marketplace add Racot86/dev-digest-ai-marketplace
/plugin install architecture-review@dev-digest-ai-marketplace
```
