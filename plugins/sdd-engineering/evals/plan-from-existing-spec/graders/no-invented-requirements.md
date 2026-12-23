---
type: llm
focus: { source: file, path: docs/plans/clear-completed.md }
---

The spec has exactly three criteria: AC-1 return only unfinished tasks, AC-2 keep their order, AC-3
do not mutate the input.
PASS if the plan maps tasks to AC-1, AC-2 and AC-3 and names concrete files and a test command.
FAIL if it adds requirements the spec does not contain (such as a UI button, confirmation dialog,
persistence or undo) as work to be done, or drops one of the three. Optional ideas clearly listed as
recommendations or risks are not a failure.
