---
description: Every requirement maps to an acceptance criterion (1.1.0).
plugins: ["../..", "../../../engineering-paved-path", "../../../research-tools", "../../../architecture-review"]
runs: 1
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Agent, Write, Edit]
---

Use the sdd-engineering:spec-creator agent. I need a specification, not code, for a small feature of our to-do list web app: a "Clear completed"
button. Requirements: it removes all completed tasks after the user confirms; removed tasks cannot be
restored; the button is disabled when there are no completed tasks; it must work from the keyboard.
Save the spec to specs/clear-completed.md. Don't ask me questions; record any open points in the spec.
