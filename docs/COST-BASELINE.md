# Cost baseline: sdd-engineering

One scenario, one eval set, one change.

## Setup

| | |
|---|---|
| Plugin | `sdd-engineering` 1.0.0, commit `a7edbc7` (dependencies 1.0.0) |
| Models | main session `claude-sonnet-5-5` (`--model sonnet`), `spec-creator` and `implementation-planner` `claude-opus-5-5` |
| Eval set | `plugins/sdd-engineering/evals`: spec request, plan from an existing spec, unrelated request (negative) |
| Runs | 3 per case, costs as reported by the Claude Code eval runner (list prices) |
| Workflow | spec request + plan request |

```bash
claude plugin eval . --eval-dir plugins/sdd-engineering/evals --runs 3 --scaffold \
  --allow-tools Write Edit --ablation none --model sonnet --keep-temp --output-dir <dir>
python3 scripts/eval-stats.py <dir>
```

## The change

`spec-creator` and `implementation-planner` preloaded two skills (`security`, `mermaid-diagram`) into every
run. They now load them with the Skill tool only when the task needs them. Models, routing and evals are
unchanged.

## Results (medians per run)

| Case | | Pass | Cost | Latency | Input | Output | Cache read | Cache write | API calls | Tool calls |
|---|---|---|---|---|---|---|---|---|---|---|
| spec | before | 2/3 | $0.345 | 90 s | 14 | 9 009 | 101 566 | 33 649 | 6 | 3 |
| spec | after | 3/3 | $0.302 | 89 s | 14 | 9 227 | 78 859 | 24 758 | 6 | 3 |
| plan | before | 3/3 | $0.222 | 34 s | 12 | 3 812 | 103 677 | 28 479 | 5 | 7 |
| plan | after | 3/3 | $0.187 | 32 s | 12 | 3 617 | 74 341 | 23 487 | 5 | 7 |
| unrelated | before | 3/3 | $0.038 | 5 s | 2 | 231 | 6 672 | 8 608 | 1 | 0 |
| unrelated | after | 3/3 | $0.038 | 5 s | 2 | 215 | 6 672 | 8 608 | 1 | 0 |

| Workflow (spec + plan) | Before | After |
|---|---|---|
| Median cost per run | $0.567 | $0.489 (-14 %) |
| Cost per successful workflow (total spend / successes, per case) | $0.742 | $0.483 |
| Median latency | 124 s | 121 s (no real change) |

## Quality gate

Passed: all 9 runs after the change are green, and no new failures or false triggers appeared.

## How far to trust this

- Three runs per case is a small sample.
- The saving to rely on is the **14 % median cost per run**, which follows from the smaller cache writes and reads.
- The larger drop in cost per *successful* workflow is partly luck: the one failed baseline run was a judge
  verdict on a long spec, and the change does not target that.
- Latency differences are noise.

## Findings while building the baseline

1. With a plain request ("I need a specification...") 1.0.0's main session wrote the spec itself and never
   called `spec-creator` (0 of 3). The workflow evals therefore name the agent. Automatic delegation is
   addressed in 1.1.0.
2. The first version of the spec grader rejected contract shapes and module diagrams, which the spec format
   requires. The grader was corrected before the baseline above was measured.
