#!/usr/bin/env node
/**
 * Builds the manifest of the stable channel from release tags.
 *
 *   node scripts/make-stable-channel.mjs <tag>... [--out <file>]
 *
 * Every plugin of the current marketplace needs exactly one {plugin}--v{version} tag.
 * Read-only towards git: it only resolves each tag to its commit.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { ROOT, loadMarketplace } from './lib/repo.mjs';

// A full HTTPS URL: the owner/repo shorthand is cloned over SSH and fails without a GitHub SSH key.
const REPOSITORY = 'https://github.com/Racot86/dev-digest-ai-marketplace.git';

function exit(message) {
  console.error(`✘ ${message}`);
  process.exit(1);
}

const args = process.argv.slice(2);
const flag = args.indexOf('--out');
const out = flag === -1 ? '' : args.splice(flag, 2)[1];
if (flag !== -1 && !out) exit('--out needs a file path');

const marketplace = loadMarketplace();
const tags = new Map();
for (const tag of args) {
  const match = /^(.+)--v\d+\.\d+\.\d+[\w.+-]*$/.exec(tag);
  if (!match) exit(`"${tag}" is not a {plugin}--v{version} tag`);
  if (tags.has(match[1])) exit(`two tags given for ${match[1]}`);
  tags.set(match[1], tag);
}
for (const name of tags.keys()) {
  if (!marketplace.plugins.some((plugin) => plugin.name === name)) exit(`unknown plugin "${name}"`);
}

const plugins = marketplace.plugins.map(({ name, description, source }) => {
  const tag = tags.get(name);
  if (!tag) exit(`no tag given for ${name}`);
  if (typeof source !== 'string') exit(`${name}: run this on main, where sources are relative paths`);
  let sha;
  try {
    sha = execFileSync('git', ['rev-parse', '--verify', `refs/tags/${tag}^{commit}`], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    exit(`tag ${tag} does not exist (try: git fetch --tags)`);
  }
  return {
    name,
    description,
    source: { source: 'git-subdir', url: REPOSITORY, path: source.replace(/^\.\//, ''), ref: tag, sha },
  };
});

const manifest = `${JSON.stringify(
  {
    ...marketplace,
    name: `${marketplace.name}-stable`,
    metadata: { ...marketplace.metadata, description: 'Stable channel: plugins pinned to release tags.' },
    plugins,
  },
  null,
  2,
)}\n`;

if (out) writeFileSync(out, manifest);
else process.stdout.write(manifest);
