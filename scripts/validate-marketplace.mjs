#!/usr/bin/env node
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadMarketplace, read, readJson } from './lib/repo.mjs';
import { scanRepository } from './lib/scan.mjs';
import { isSemver, satisfies } from './lib/semver.mjs';

const errors = [];
const fail = (message) => errors.push(message);

/** A plugin fetched from git (the stable channel) must be pinned to a commit. */
function checkPinned(name, source) {
  if (source.source !== 'git-subdir') return fail(`${name}: only git-subdir object sources are allowed`);
  for (const field of ['url', 'path', 'ref']) {
    if (!source[field]) fail(`${name}: source.${field} is missing`);
  }
  if (!/^[0-9a-f]{40}$/.test(source.sha ?? '')) fail(`${name}: source.sha must be a full commit SHA`);
}

function checkPlugin(entry, plugins) {
  const { name, source } = entry;
  if (typeof source !== 'string') return checkPinned(name, source);
  if (!source.startsWith('./') || source.includes('..')) return fail(`${name}: source must be a "./" path`);

  const dir = join(ROOT, source);
  const manifestPath = join(dir, '.claude-plugin', 'plugin.json');
  if (!existsSync(manifestPath)) return fail(`${name}: ${source}/.claude-plugin/plugin.json not found`);

  const manifest = readJson(manifestPath);
  if (manifest.name !== name) fail(`${name}: plugin.json name is "${manifest.name}"`);
  if (!isSemver(manifest.version)) fail(`${name}: version "${manifest.version}" is not SemVer`);
  if (entry.version && entry.version !== manifest.version) {
    fail(`${name}: marketplace version ${entry.version} differs from plugin.json ${manifest.version}`);
  }
  for (const file of ['README.md', 'CHANGELOG.md', 'COMPATIBILITY.md']) {
    if (!existsSync(join(dir, file))) fail(`${name}: ${file} is missing`);
  }
  const heading = new RegExp(`^##\\s+\\[?v?${String(manifest.version).replaceAll('.', '\\.')}(?![\\w.-])`, 'm');
  const changelog = read(join(dir, 'CHANGELOG.md'));
  if (changelog && !heading.test(changelog)) fail(`${name}: CHANGELOG.md has no "## ${manifest.version}" section`);
  plugins.set(name, manifest);
}

function checkDependencies(marketplace, plugins) {
  const allowed = new Set(marketplace.allowCrossMarketplaceDependenciesOn ?? []);
  for (const [name, manifest] of plugins) {
    for (const dependency of manifest.dependencies ?? []) {
      const spec = typeof dependency === 'string' ? { name: dependency } : dependency;
      const [target, market = spec.marketplace] = spec.name.split('@');
      if (market && market !== marketplace.name) {
        if (!allowed.has(market)) fail(`${name}: marketplace "${market}" is not allowlisted`);
        continue;
      }
      const found = plugins.get(target);
      if (!found) {
        fail(`${name}: dependency "${target}" is not in the marketplace`);
        continue;
      }
      if (!spec.version) continue;
      const ok = satisfies(found.version, spec.version);
      if (ok === null) fail(`${name}: unsupported range "${spec.version}" for ${target}`);
      else if (!ok) fail(`${name}: ${target}@${found.version} does not satisfy ${spec.version}`);
    }
  }
}

function checkCycles(plugins) {
  const done = new Set();
  const visit = (name, trail) => {
    if (trail.includes(name)) return fail(`dependency cycle: ${[...trail, name].join(' -> ')}`);
    if (done.has(name)) return;
    for (const dependency of plugins.get(name)?.dependencies ?? []) {
      visit((dependency.name ?? dependency).split('@')[0], [...trail, name]);
    }
    done.add(name);
  };
  for (const name of plugins.keys()) visit(name, []);
}

const marketplace = loadMarketplace();
if (!marketplace.name) fail('marketplace.json: name is missing');
if (!marketplace.owner?.name) fail('marketplace.json: owner.name is missing');

const plugins = new Map();
const seen = new Set();
for (const entry of marketplace.plugins ?? []) {
  if (seen.has(entry.name)) fail(`${entry.name}: listed twice`);
  seen.add(entry.name);
  checkPlugin(entry, plugins);
}
// Pinned channels have no local manifests to compare dependency ranges against.
if ((marketplace.plugins ?? []).every((entry) => typeof entry.source === 'string')) {
  checkDependencies(marketplace, plugins);
  checkCycles(plugins);
}
for (const finding of scanRepository()) fail(finding);

if (errors.length) {
  console.error(errors.map((error) => `✘ ${error}`).join('\n'));
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`✔ ${marketplace.name}: ${seen.size} plugin(s) valid`);
