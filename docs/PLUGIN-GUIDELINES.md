# Plugin guidelines

## Scope

- One plugin, one purpose. Put content shared by several plugins into its own plugin and depend on it.
- A skill or agent belongs to exactly one plugin. Do not copy files between plugins.

## Skills and agents

- `description` says what it does and when to use it. It is what Claude matches on, so be specific.
- Keep `SKILL.md` short; move reference material into files next to it and link them relatively.
- Give agents the smallest tool set that works. Reviewers and researchers are read-only.
- Do not assume one repository's layout without saying so in `COMPATIBILITY.md`.

## Context cost

Every description is loaded into each session. Check the cost with `claude plugin details <name>`
before and after a change.

## Portability

- No absolute paths. Inside a plugin use `${CLAUDE_PLUGIN_ROOT}` in hooks and MCP configuration.
- Never reference files outside the plugin directory: only that directory is installed.

## Each plugin has

`.claude-plugin/plugin.json`, `README.md` (what it ships, how to use it), `CHANGELOG.md`
(a `## x.y.z` section per release) and `COMPATIBILITY.md` (Claude Code version, stack assumptions).
