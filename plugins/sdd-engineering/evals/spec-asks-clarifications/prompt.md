---
description: An ambiguous spec request yields questions, not an invented spec.
plugins: ["../..", "../../../engineering-paved-path", "../../../research-tools", "../../../architecture-review"]
runs: 1
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Agent, Write, Edit]
---

Use the sdd-engineering:spec-creator agent: we need a spec for "notifications" in our to-do list web app.
