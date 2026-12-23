/** Reads the top-level scalar keys of a YAML frontmatter block; enough for name/description/model/tools. */
export function parseFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(text);
  if (!match) return { data: {}, body: text };

  const data = {};
  let key = null;
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (pair) {
      key = pair[1];
      data[key] = /^[>|][+-]?$/.test(pair[2]) ? '' : pair[2];
    } else if (key && /^\s+[^\s#-]/.test(line)) {
      data[key] = `${data[key]} ${line.trim()}`.trim();
    }
  }
  for (const [name, value] of Object.entries(data)) {
    data[name] = value.trim().replace(/^(["'])([\s\S]*)\1$/, '$2');
  }
  return { data, body: text.slice(match[0].length) };
}
