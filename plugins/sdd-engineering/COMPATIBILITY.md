# Compatibility

| Requirement | Version | Needed for |
|---|---|---|
| Claude Code | >= 2.1.110 | version-constrained plugin dependencies |
| Claude Code | >= 2.1.269 | running the evals (`claude plugin eval`) |
| Python | 3.8+ | `workflow-retro` `deep` mode only |
| Git | any recent | changed-file detection in `run-plan` (optional) |

Dependencies, all from the `dev-digest-ai-marketplace` marketplace:

| Plugin | Constraint |
|---|---|
| `engineering-paved-path` | `^1.0.0` |
| `research-tools` | `^1.0.0` |
| `architecture-review` | `^1.0.0` |

`workflow-retro` `deep` mode reads Claude Code's on-disk session journals, whose format is internal
and may change between releases.
