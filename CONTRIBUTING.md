# Contributing

## Structure

```text
.claude-plugin/marketplace.json     catalog
plugins/<name>/
  .claude-plugin/plugin.json        manifest
  skills/<skill>/SKILL.md
  agents/<agent>.md
  README.md  CHANGELOG.md  COMPATIBILITY.md
scripts/                            validate, build index, stable channel
site/                               catalog site
```

## Manifest fields

| Field | Rule |
|---|---|
| `name` | required; same as the directory and the marketplace entry |
| `version` | required SemVer; set here only, not in the marketplace entry |
| `description` | required; one sentence |
| `author` | owner shown in the catalog |
| `repository`, `license` | this repository, `MIT` |
| `keywords` | used by catalog search |
| `dependencies` | see below |

## Dependency rules

- Declare `{ "name": "...", "version": "^x.y.z" }`. Accepted range forms: `^`, `~`, exact, and
  comparators such as `>=1.0.0 <2.0.0`.
- Depend only on plugins of this marketplace, without cycles.
- The current version of a dependency must satisfy the range.
- Release tags `{plugin}--v{version}` make ranges resolvable ([docs/RELEASES.md](docs/RELEASES.md)).

## Checks

```sh
node scripts/validate-marketplace.mjs
claude plugin validate .
node scripts/build-index.mjs
cd site && npm ci && npm run build
```

CI runs the validator and the site build as two separate checks on every pull request.

## Pull request checklist

- [ ] Version bumped and `CHANGELOG.md` updated for every changed plugin
- [ ] `README.md` / `COMPATIBILITY.md` still true
- [ ] No secrets or absolute paths
- [ ] Hooks, MCP servers or scripts are called out in the description
- [ ] All checks above pass
- [ ] Plugin tried locally: `claude --plugin-dir plugins/<name>`
