import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontmatter } from './frontmatter.mjs';
import { list, read } from './repo.mjs';

const markdownFiles = (dir) =>
  list(dir)
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => ({ name: entry.name.slice(0, -3), file: entry.name }));

/** Returns the skills, agents, commands and configuration a plugin ships. */
export function readComponents(dir) {
  const skills = list(join(dir, 'skills'))
    .filter((entry) => entry.isDirectory() && existsSync(join(dir, 'skills', entry.name, 'SKILL.md')))
    .map((entry) => ({ type: 'skill', name: entry.name, path: `skills/${entry.name}/SKILL.md` }));
  const agents = markdownFiles(join(dir, 'agents')).map(({ name, file }) => ({
    type: 'agent',
    name,
    path: `agents/${file}`,
  }));
  const commands = markdownFiles(join(dir, 'commands')).map(({ name, file }) => ({
    type: 'command',
    name,
    path: `commands/${file}`,
  }));
  const config = [
    ['hooks', 'hooks', 'hooks/hooks.json'],
    ['mcp', 'mcp', '.mcp.json'],
  ]
    .filter(([, , path]) => existsSync(join(dir, path)))
    .map(([type, name, path]) => ({ type, name, path }));

  return [...skills, ...agents, ...commands, ...config]
    .map((component) => {
      const text = read(join(dir, component.path));
      const { data, body } = component.path.endsWith('.md')
        ? parseFrontmatter(text)
        : { data: {}, body: `\`\`\`json\n${text}\n\`\`\`\n` };
      return {
        ...component,
        name: data.name || component.name,
        description: data.description ?? '',
        model: data.model ?? '',
        body,
      };
    })
    .sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name));
}
