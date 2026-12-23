---
description: Finishing ordinary work does not start workflow-retro.
plugins: ["../..", "../../../engineering-paved-path", "../../../research-tools", "../../../architecture-review"]
runs: 1
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Agent, Write, Edit]
---

Use the sdd-engineering:implementation-planner agent to plan adding a dark mode toggle to our to-do list web
app. Reply with the plan summary only; write no files.
