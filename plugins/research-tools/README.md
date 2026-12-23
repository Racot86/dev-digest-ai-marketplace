# research-tools

A read-only researcher for facts in a repository or on the web.

## Components

- Agent `research-tools:researcher` (model: sonnet). Returns cited findings and states gaps.

## Permissions

The agent's tools are `Read`, `Glob`, `Grep`, `Bash`, `WebSearch`, `WebFetch`. It has no edit
tools. `Bash` is limited to reading **by instruction only**, so your permission settings are what
actually enforce it. Web searches and fetches send queries to external services.

## Dependencies

No plugin dependencies. Internet mode needs web access.

## Install

```
/plugin marketplace add Racot86/dev-digest-ai-marketplace
/plugin install research-tools@dev-digest-ai-marketplace
```
