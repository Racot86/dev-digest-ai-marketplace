import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

export const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');

export const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

export const list = (dir) => (existsSync(dir) ? readdirSync(dir, { withFileTypes: true }) : []);

export const loadMarketplace = () => readJson(join(ROOT, '.claude-plugin', 'marketplace.json'));
