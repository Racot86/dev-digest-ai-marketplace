# Security

A plugin runs with the permissions of the person who installs it. Review a plugin change the way you
review code that will run on a colleague's machine.

## Rules

- No secrets, tokens or private keys in the repository. It is public, and so is its history.
- No absolute paths to a home directory (they break on other machines and reveal user names).
- Hooks, MCP servers and scripts need an explicit mention in the pull request.
- GitHub Actions are pinned to full commit SHAs, with minimal `permissions`.
- The catalog site sanitizes all markdown before rendering it.

`node scripts/validate-marketplace.mjs` checks for common secret formats and home paths. It is a
safety net, not a guarantee.

## Reporting a problem

Use GitHub's private vulnerability reporting on the repository if it is enabled. Otherwise open an
issue that asks for contact, without any details.

## After a bad release

1. **Leaked secret:** revoke or rotate it first. Removing the commit does not undo the exposure.
2. **Stop the spread:** publish a higher patch version that restores the last good content
   (see [RELEASES.md](RELEASES.md#rollback)). Users only get a new copy when the version changes.
3. **Harmful tag:** delete the bad `{plugin}--v{version}` tag so that version ranges stop resolving
   to it. Never move a tag to other content; release a new version.
4. **Tell users** to update, or to disable the plugin until they have:
   `claude plugin disable <plugin>@dev-digest-ai-marketplace`. Deleting something from the
   repository does not remove cached copies from their machines.
5. **Record** what happened under the fixed version in the plugin's `CHANGELOG.md`.
