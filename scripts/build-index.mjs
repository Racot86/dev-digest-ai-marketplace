#!/usr/bin/env node
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { readComponents } from './lib/components.mjs';
import { ROOT, loadMarketplace, read, readJson } from './lib/repo.mjs';
import { compare, isSemver } from './lib/semver.mjs';

const OUT = join(ROOT, 'site', 'public');

function write(path, content) {
  const target = join(OUT, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

/** Splits "## [1.2.0] - 2026-01-01" sections out of a Keep a Changelog file. */
function parseReleases(plugin, changelog) {
  const sections = changelog.split(/^##\s+/m).slice(1);
  return sections.flatMap((section) => {
    const [title, ...rest] = section.split('\n');
    const match = /^\[?v?(\d+\.\d+\.\d+[\w.+-]*)\]?(?:.*?(\d{4}-\d{2}-\d{2}))?/.exec(title);
    if (!match || !isSemver(match[1])) return [];
    return [{ plugin, version: match[1], date: match[2] ?? '', notes: rest.join('\n').trim() }];
  });
}

function addDoc(id, markdown) {
  if (!markdown.trim()) return '';
  const path = `bodies/${id}.md`;
  write(path, markdown);
  return path;
}

const marketplace = loadMarketplace();
rmSync(join(OUT, 'bodies'), { recursive: true, force: true });

const releases = [];
const plugins = marketplace.plugins
  .filter((entry) => typeof entry.source === 'string')
  .map((entry) => {
    const dir = join(ROOT, entry.source);
    const manifest = readJson(join(dir, '.claude-plugin', 'plugin.json'));
    const { name } = entry;
    releases.push(...parseReleases(name, read(join(dir, 'CHANGELOG.md'))));
    return {
      name,
      version: manifest.version,
      description: manifest.description ?? entry.description ?? '',
      owner: manifest.author?.name ?? marketplace.owner.name,
      license: manifest.license ?? '',
      keywords: manifest.keywords ?? [],
      source: entry.source.replace(/^\.\//, ''),
      dependencies: (manifest.dependencies ?? []).map((dependency) =>
        typeof dependency === 'string'
          ? { name: dependency, version: '' }
          : { name: dependency.name, version: dependency.version ?? '' },
      ),
      docs: {
        readme: addDoc(`${name}/readme`, read(join(dir, 'README.md'))),
        changelog: addDoc(`${name}/changelog`, read(join(dir, 'CHANGELOG.md'))),
        compatibility: addDoc(`${name}/compatibility`, read(join(dir, 'COMPATIBILITY.md'))),
      },
      components: readComponents(dir).map(({ body, ...component }) => {
        const id = `${name}:${component.type}:${component.name}`;
        const file = component.name.replace(/[^\w.-]/g, '-');
        return { ...component, id, body: addDoc(`${name}/${component.type}-${file}`, body) };
      }),
    };
  });

releases.sort((a, b) => b.date.localeCompare(a.date) || compare(b.version, a.version) || a.plugin.localeCompare(b.plugin));

const count = (type) => plugins.flatMap((plugin) => plugin.components).filter((c) => c.type === type).length;
const stats = {
  plugins: plugins.length,
  skills: count('skill'),
  agents: count('agent'),
  commands: count('command'),
  releases: releases.length,
};

write(
  'index.json',
  JSON.stringify(
    {
      marketplace: marketplace.name,
      description: marketplace.description ?? marketplace.metadata?.description ?? '',
      owner: marketplace.owner.name,
      plugins,
    },
    null,
    2,
  ),
);
write('releases.json', JSON.stringify(releases, null, 2));
write('stats.json', JSON.stringify(stats, null, 2));
console.log(`✔ index built: ${Object.entries(stats).map(([key, value]) => `${value} ${key}`).join(', ')}`);
