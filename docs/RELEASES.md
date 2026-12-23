# Releases

Checked against the Claude Code documentation:
[marketplaces](https://code.claude.com/docs/en/plugin-marketplaces) and
[dependencies](https://code.claude.com/docs/en/plugin-dependencies).

## Versioning

Each plugin has its own SemVer version in `plugin.json`:

| Change | Bump |
|---|---|
| Removed or renamed skill or agent, behaviour users rely on changes | major |
| New skill, agent or capability | minor |
| Fix or wording | patch |

Users get a new copy only when the version string changes, so every released change needs a bump.
The marketplace entry carries no `version`; `plugin.json` is the single source.

## Release a plugin

1. In a pull request: bump `version`, add the `## x.y.z` section to `CHANGELOG.md`, update
   `COMPATIBILITY.md` if needed. Widen dependency ranges when the major version of a dependency moves.
2. Merge, then on an up-to-date `main`:

```sh
claude plugin tag --push --dry-run plugins/<plugin>
claude plugin tag --push plugins/<plugin>
```

This creates and pushes the tag `{plugin}--v{version}`. Dependency ranges such as `^1.0.0` resolve to
the highest matching tag in this repository, so tag dependencies before the plugins that need them.

## Update

```sh
claude plugin marketplace update dev-digest-ai-marketplace
claude plugin update engineering-paved-path@dev-digest-ai-marketplace
claude plugin update research-tools@dev-digest-ai-marketplace
claude plugin update architecture-review@dev-digest-ai-marketplace
claude plugin update sdd-engineering@dev-digest-ai-marketplace
```

Then `/reload-plugins` or restart. Auto-update is off by default for third-party marketplaces and can
be turned on under `/plugin` → Marketplaces.

## Stable channel

A second catalog on the `stable` branch, named `dev-digest-ai-marketplace-stable`. Every entry is a
`git-subdir` source pinned by `ref` (release tag) and `sha` (its commit):

```json
{
  "name": "sdd-engineering",
  "source": {
    "source": "git-subdir",
    "url": "https://github.com/Racot86/dev-digest-ai-marketplace.git",
    "path": "plugins/sdd-engineering",
    "ref": "sdd-engineering--v1.0.0",
    "sha": "<full 40-character commit SHA>"
  }
}
```

Keep `url` as a full HTTPS address. The `owner/repo` shorthand is cloned over SSH for `git-subdir` sources and
fails on a machine without a GitHub SSH key (found in the first rollback rehearsal).

Smoke test after switching: the `spec-small-feature`, `plan-from-existing-spec` and `unrelated-request` eval
cases against the pinned release tag.

### Create or move it

The release tags must exist first. On `main`:

```sh
git fetch --tags
node scripts/make-stable-channel.mjs \
  engineering-paved-path--v1.0.0 research-tools--v1.0.0 \
  architecture-review--v1.0.0 sdd-engineering--v1.0.0 \
  --out stable-marketplace.tmp.json
git switch stable            # first time: git switch -c stable
mv stable-marketplace.tmp.json .claude-plugin/marketplace.json
git commit -m "chore: stable channel on 1.0.0" .claude-plugin/marketplace.json
git push -u origin stable
git switch main
```

### Use it

Remove the main channel first, so the same plugins are not installed twice:

```sh
claude plugin uninstall sdd-engineering@dev-digest-ai-marketplace
claude plugin prune
claude plugin marketplace remove dev-digest-ai-marketplace
claude plugin marketplace add Racot86/dev-digest-ai-marketplace#stable
claude plugin install sdd-engineering@dev-digest-ai-marketplace-stable
claude plugin list
```

## Rollback

There is **no `plugin rollback` command**. Choose one of these.

**Fix forward (reaches every user).** Restore the last good content and release it under a higher
version, for example 1.1.1 with the content of 1.0.0:

```sh
git restore --source=<plugin>--v1.0.0 -- plugins/<plugin>
git diff --stat <plugin>--v1.0.0 -- plugins/<plugin>   # expect no difference
# set version to 1.1.1, add the CHANGELOG section, open a pull request, merge, then tag
```

**Switch to the stable channel (one user, right now).** Follow [Use it](#use-it).

> **Limit of the stable channel.** A dependency declared with a range (`^1.0.0`) is resolved against
> the repository's `{plugin}--v*` tags. The documentation does not say that an entry's `ref`/`sha`
> wins over a newer tag in the range, and this has not been tested here. After switching, check the
> versions in `claude plugin list`. If a dependency is newer than pinned, fix forward, or delete the
> bad tag from the remote and reinstall.

## Rehearsal record: 2026-12-23

Project: [devdigest-ci-demo](https://github.com/Racot86/devdigest-ci-demo), Claude Code 2.1.337, project scope.

1. Installed 1.0.0 from the main channel and ran spec, plan, `run-plan` and retro (review gate and plan
   verifier passed, 10/10 tests).
2. Released 1.1.0; `marketplace update` + `plugin update` moved the project to `sdd-engineering` 1.1.0. A plain
   spec request was delegated to `spec-creator` and the spec had a `## Requirement coverage` table.
3. Returned to stable: `uninstall`, `prune`, `marketplace remove`, `marketplace add ...#stable`, `install`.
   `claude plugin list --json` and the session trace showed `sdd-engineering` 1.0.0. Dependencies are listed as
   `1.0.0-a7edbc762753` (version plus pinned commit).
4. Project files (specs, plans, retro ledger, code) were untouched. The plugins keep no data of their own.
5. Smoke eval on tag `sdd-engineering--v1.0.0`: 3/3 cases passed.

The smoke cases are the 1.1.0 versions of those three prompts, which name the agent: 1.0.0 does not delegate a
plain spec request (see `COST-BASELINE.md`).
