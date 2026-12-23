# Catalog site spec

Static catalog of the marketplace at <https://racot86.github.io/dev-digest-ai-marketplace/>.

## Data

`scripts/build-index.mjs` turns the repository into `site/public/` (generated, git-ignored):

| File | Content |
|---|---|
| `index.json` | marketplace, plugins, dependencies, components |
| `releases.json` | CHANGELOG sections of all plugins, newest first |
| `stats.json` | plugin, skill, agent, command and release counts |
| `bodies/` | README, CHANGELOG, COMPATIBILITY and component markdown |

The repository is the only source. No backend, no analytics.

## Pages

| Route | Shows |
|---|---|
| `#/` | plugin cards and counts |
| `#/search` | full-text search (MiniSearch) over name, description, keywords, README and component files |
| `#/plugin/<name>` | version, owner, compatibility, dependencies, components, copy-install commands |
| `#/artifact/<plugin>:<type>:<name>` | one skill, agent, command or configuration |
| `#/whats-new` | releases |
| `#/getting-started` | add, install, update |

## Rules

- Hash routing and relative asset paths, so it works under a GitHub Pages sub-path.
- All markdown is rendered with `marked` and sanitized with DOMPurify.
- Dark theme by default, light toggle.
- UI strings live in `site/src/i18n/en.ts`. One component per file.

## Local build

```sh
node scripts/build-index.mjs
cd site && npm ci && npm run build
```
