# Enforcement — a dependency-cruiser gate (TypeScript / JavaScript)

Optional. Use it only if the repository has no architecture gate of its own and the user wants
one: it adds a dev dependency and a config file.

## Starting config — `.dependency-cruiser.cjs`

Adjust every path pattern to the repository's real folders. dependency-cruiser uses RE2-style
rules: express exclusions with `pathNot`; `$1` in `to.path` refers to the group in `from.path`.

```js
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    { name: 'no-circular', severity: 'warn', from: {}, to: { circular: true } },
    {
      name: 'core-is-pure',
      severity: 'error',
      from: { path: '^src/domain/' },
      to: { path: '^src/(adapters|db|modules)/|^node:(fs|http|https)' },
    },
    {
      name: 'services-depend-on-ports',
      severity: 'error',
      from: { path: '^src/modules/[^/]+/service' },
      to: { path: '^src/adapters/' },
    },
    {
      name: 'routes-are-thin',
      severity: 'error',
      from: { path: '^src/modules/[^/]+/routes' },
      to: { path: '^src/(adapters|db)/' },
    },
    {
      name: 'no-cross-module-internals',
      severity: 'warn',
      from: { path: '^src/modules/([^/]+)/' },
      to: { path: '^src/modules/([^/]+)/', pathNot: '^src/modules/$1/' },
    },
    {
      name: 'adapters-dont-know-modules',
      severity: 'error',
      from: { path: '^src/adapters/' },
      to: { path: '^src/modules/' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: ['node_modules', '/dist/', '\\.test\\.ts$'] },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
  },
};
```

## Run it

```bash
npx depcruise src --config .dependency-cruiser.cjs
```

The command fails only on `error` findings.

## Adopt as a ratchet

- Make a rule `error` if the codebase already satisfies it.
- Start rules with existing violations at `warn`, and promote them as the backlog is cleared.
- Document each `pathNot` exception with its reason, and delete it when the reason is gone.
