const VERSION = /^(\d+)\.(\d+)\.(\d+)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

export const isSemver = (value) => VERSION.test(value ?? '');

const parts = (value) => VERSION.exec(value).slice(1, 4).map(Number);

export function compare(a, b) {
  const [x, y] = [parts(a), parts(b)];
  for (let i = 0; i < 3; i += 1) if (x[i] !== y[i]) return x[i] - y[i];
  return 0;
}

function upperBound(operator, [major, minor, patch]) {
  if (operator === '~') return `${major}.${minor + 1}.0`;
  if (major > 0) return `${major + 1}.0.0`;
  if (minor > 0) return `0.${minor + 1}.0`;
  return `0.0.${patch + 1}`;
}

/**
 * Supports the range forms this repository allows: ^x.y.z, ~x.y.z, x.y.z and
 * space-separated comparators (>=, >, <=, <, =). Returns null for anything else.
 */
export function satisfies(version, range) {
  let result = true;
  for (const token of range.trim().split(/\s+/)) {
    const match = /^(\^|~|>=|<=|>|<|=)?(.+)$/.exec(token);
    if (!match || !isSemver(match[2])) return null;
    const [, operator = '=', target] = match;
    const diff = compare(version, target);
    const checks = {
      '=': () => diff === 0,
      '>': () => diff > 0,
      '>=': () => diff >= 0,
      '<': () => diff < 0,
      '<=': () => diff <= 0,
    };
    const ok = checks[operator]
      ? checks[operator]()
      : diff >= 0 && compare(version, upperBound(operator, parts(target))) < 0;
    result &&= ok;
  }
  return result;
}
