# DevDigest AI Marketplace

Claude Code plugin marketplace with the DevDigest engineering harness.

**Catalog:** <https://racot86.github.io/dev-digest-ai-marketplace/>

| Plugin | What it ships | Depends on |
|---|---|---|
| `engineering-paved-path` | Shared engineering skills | none |
| `research-tools` | Read-only researcher agent | none |
| `architecture-review` | Read-only architecture reviewer agent | `engineering-paved-path` |
| `sdd-engineering` | Spec, plan, implement, verify, retro | all three above |

## Install

In a Claude Code session:

```text
/plugin marketplace add Racot86/dev-digest-ai-marketplace
/plugin install sdd-engineering@dev-digest-ai-marketplace
```

Dependencies are installed with it.

## Update

```sh
claude plugin marketplace update dev-digest-ai-marketplace
claude plugin update sdd-engineering@dev-digest-ai-marketplace
```

Update dependencies the same way, then `/reload-plugins`. See [docs/RELEASES.md](docs/RELEASES.md#update).

## Rollback

There is no `plugin rollback` command. Either the maintainer releases a higher version with the last
good content, or you switch to the pinned stable channel:

```sh
claude plugin marketplace add Racot86/dev-digest-ai-marketplace#stable
claude plugin install sdd-engineering@dev-digest-ai-marketplace-stable
```

Uninstall the main-channel plugins first; full steps and limits are in
[docs/RELEASES.md](docs/RELEASES.md#rollback). The `stable` branch exists only after it has been
created as described there.

## Documentation

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [docs/PLUGIN-GUIDELINES.md](docs/PLUGIN-GUIDELINES.md)
- [docs/RELEASES.md](docs/RELEASES.md)
- [docs/SECURITY.md](docs/SECURITY.md)
- [docs/SITE-SPEC.md](docs/SITE-SPEC.md)

## License

[MIT](LICENSE)
