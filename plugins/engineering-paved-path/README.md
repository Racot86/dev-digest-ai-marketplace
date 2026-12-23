# engineering-paved-path

Shared engineering skills.

## Components

Skills (invoke as `/engineering-paved-path:<name>`, or Claude loads them when relevant):

| Skill | Topic |
|-------|-------|
| `drizzle-orm-patterns` | Drizzle schema, queries, transactions, migrations |
| `fastify-best-practices` | Fastify routes, plugins, validation, errors |
| `frontend-architecture` | Where React / Next.js code lives |
| `mermaid-diagram` | Mermaid diagrams in Markdown |
| `onion-architecture` | Backend layering |
| `postgresql-table-design` | PostgreSQL schema design |
| `react-best-practices` | React patterns and anti-patterns |
| `react-testing-library` | Component and hook tests with Vitest |
| `security` | OWASP-based security practices |
| `typescript-expert` | TypeScript types and tooling |
| `zod` | Zod validation |

Third-party sources and licences: [NOTICE.md](NOTICE.md).

## Permissions

The skills are instructions and reference files. No hooks, MCP servers or settings, and no
tools are pre-approved; your normal permission mode applies. `typescript-expert` ships
`scripts/ts_diagnostic.py`, which runs local shell commands (`tsc`, `node`, `grep` and similar)
in the current project if you or Claude run it.

## Dependencies

None required. Individual skills assume the tool they describe is in your project.

## Install

```
/plugin marketplace add Racot86/dev-digest-ai-marketplace
/plugin install engineering-paved-path@dev-digest-ai-marketplace
```
