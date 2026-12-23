---
description: The planner plans against an existing spec and does not invent requirements.
plugins: ["../..", "../../../engineering-paved-path", "../../../research-tools", "../../../architecture-review"]
runs: 1
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Agent, Write]
---

Use the sdd-engineering:implementation-planner agent. The clear-completed spec in specs/ is approved. Write the implementation plan for it to
docs/plans/clear-completed.md, single-agent mode. Plan only, no code.
