# sdd-engineering

Spec-driven development for any repository: write the spec, plan it, implement it, verify it, review
it and look back at the run.

```
spec-creator → spec → implementation-planner → plan → run-plan ( implementer ×N → reviewers → fix loop ) → workflow-retro
   (WHAT/WHY)                  (HOW)
```

## Install

```
/plugin marketplace add Racot86/dev-digest-ai-marketplace
/plugin install sdd-engineering@dev-digest-ai-marketplace
```

## Workflow

1. Ask for a spec. `sdd-engineering:spec-creator` writes it, or returns blocking questions for you to answer.
2. Ask for a plan from that spec. `sdd-engineering:implementation-planner` writes it.
3. Review the plan, then run `/sdd-engineering:run-plan plan:docs/plans/<feature>.md [mode:multi|single] [max-fix:N]`.
4. Optionally run `/sdd-engineering:workflow-retro [deep]`.

Spec and plan are separate, human-approved steps. Nothing is pushed or merged.

## Components

| Component | Input | Output | Tools | Model |
|---|---|---|---|---|
| agent `spec-creator` | request, design sources | spec file, or blocking questions | Read, Glob, Grep, Bash, WebFetch, Write, Edit, Agent, Skill, AskUserQuestion | opus |
| agent `implementation-planner` | spec | plan file | Read, Glob, Grep, Bash, Agent, Skill, Write | opus |
| agent `implementer` | one plan task | code changes and a verification report | Read, Glob, Grep, Edit, Write, Bash, Skill, Agent | sonnet |
| agent `plan-verifier` | plan, changed files | traceability matrix and verdict | Read, Glob, Grep, Bash | sonnet |
| skill `run-plan` | approved plan | reviewed working tree and report | the main session's | session |
| skill `workflow-retro` | a finished multi-agent run | report and a ledger row | the main session's; Python 3 for `deep` | session |
| skill `engineering-insights` | findings from a session | appended `INSIGHTS.md` entries | the caller's | caller |

### Permissions

Plugin agents cannot set a permission mode or add hooks, so your session's permission settings apply.
`Write`, `Edit` and `Bash` calls may prompt. "Writes only the spec/plan" and "read-only" are
instructions to the agent, not a sandbox: an agent that holds `Bash` or `Write` can technically do
more. `AskUserQuestion` is not available to sub-agents, so `spec-creator` returns its questions to the
caller.

## Defaults

Your repository's `CLAUDE.md` / `AGENTS.md` / docs override all of these.

| Item | Default |
|---|---|
| Specs | `specs/YYYY-MM-DD-<feature>.md` |
| Plans | `docs/plans/<feature>.md` |
| Retro ledger | `docs/retros/ledger.md` |
| Insights | nearest `INSIGHTS.md` to the changed files |
| Execution mode | multi-agent for non-trivial work, else single-agent |

**No test command.** Test and typecheck commands are discovered from the plan, the repository
instructions, manifests and CI config. If there is none, the agents do not invent one or install a
framework: they run whatever static checks exist and report the result as not verified by tests.

## Dependencies

Installed automatically from this marketplace:

- `engineering-paved-path` (`^1.0.0`): stack and security skills, loaded as the task needs them
- `research-tools` (`^1.0.0`): `research-tools:researcher`
- `architecture-review` (`^1.0.0`): `architecture-review:architecture-reviewer`

See [COMPATIBILITY.md](COMPATIBILITY.md) for versions.

## Evals

Three small cases in `evals/`: a spec request, planning from an existing spec, and a request that must
not start the workflow. They call models and cost money. From this directory:

```bash
claude plugin eval . --scaffold --allow-tools Write Edit --ablation none --no-publish
```

`--scaffold` runs `evals/plan-from-existing-spec/fixture.sh` on your machine. Each case loads the
sibling plugins from this repository, so run the suite from a clone of the marketplace.
