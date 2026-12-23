import { join, relative } from 'node:path';
import { ROOT, list, read } from './repo.mjs';

const SKIP = new Set(['.git', '.claude', 'node_modules', 'dist', 'bodies']);
const TEXT = /\.(md|json|mjs|js|ts|tsx|jsx|py|sh|ya?ml|html|css|txt|toml)$|(^|\/)(\.env[^/]*|CODEOWNERS|LICENSE)$/;

const RULES = [
  ['absolute path', /\/(?:Users|home)\/[A-Za-z0-9._-]+/],
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})/],
  ['API key', /\bsk-(?:ant-|or-|proj-)?[A-Za-z0-9_-]{32,}/],
  ['Slack token', /\bxox[baprs]-[A-Za-z0-9-]{20,}/],
];

function* files(dir) {
  for (const entry of list(dir)) {
    if (SKIP.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (TEXT.test(path)) yield path;
  }
}

/** Reports file, line and rule only, so a leaked value is never echoed into CI logs. */
export function scanRepository() {
  const findings = [];
  for (const path of files(ROOT)) {
    read(path)
      .split('\n')
      .forEach((line, index) => {
        for (const [label, pattern] of RULES) {
          if (pattern.test(line)) findings.push(`${relative(ROOT, path)}:${index + 1}: ${label}`);
        }
      });
  }
  return findings;
}
