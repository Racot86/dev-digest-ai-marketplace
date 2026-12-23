---
description: A spec request for a small feature yields a spec with no implementation details.
plugins: ["../..", "../../../engineering-paved-path", "../../../research-tools", "../../../architecture-review"]
runs: 1
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Agent, Write, Edit]
---

Use the sdd-engineering:spec-creator agent. I need a specification, not code, for a small feature of our to-do list web app: a "Clear completed"
button that removes all completed tasks after the user confirms. Removed tasks cannot be restored,
the button is disabled when there are no completed tasks, and nothing else is in scope.
Save the spec to specs/clear-completed.md. Don't ask me questions; record any open points in the spec.
