/**
 * Workaround for Storybook's internal `glob` dependency treating `[` and `]`
 * in ancestor workspace directory names (e.g. `[1] Work/[3] Design System`)
 * as glob character classes instead of literal path characters.
 *
 * Uses Node's in-memory `registerHooks` without modifying `node_modules`.
 */
import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const cwd = process.cwd().replaceAll('\\', '/');
const hasBrackets = cwd.includes('[') || cwd.includes(']');

if (hasBrackets) {
  const escapedCwd = cwd.replaceAll('[', '\\[').replaceAll(']', '\\]');
  const patchHelper = `
const __sbCwd = ${JSON.stringify(cwd)};
const __sbEscapedCwd = ${JSON.stringify(escapedCwd)};
const __sbFixPattern = (p) => {
  if (typeof p === 'string' && p.startsWith(__sbCwd)) {
    return __sbEscapedCwd + p.slice(__sbCwd.length);
  }
  if (Array.isArray(p)) return p.map(__sbFixPattern);
  return p;
};
`;

  registerHooks({
    load(url, context, nextLoad) {
      if (url.startsWith('file://') && url.includes('/node_modules/storybook/')) {
        const filePath = fileURLToPath(url);
        const source = readFileSync(filePath, 'utf8');
        if (source.includes('async function glob_(pattern, options = {})')) {
          const patched =
            patchHelper +
            source
              .replace(
                'async function glob_(pattern, options = {}) {\n  return new Glob(pattern, options).walk();',
                'async function glob_(pattern, options = {}) {\n  return new Glob(__sbFixPattern(pattern), options).walk();'
              )
              .replace(
                'function globSync(pattern, options = {}) {\n  return new Glob(pattern, options).walkSync();',
                'function globSync(pattern, options = {}) {\n  return new Glob(__sbFixPattern(pattern), options).walkSync();'
              );
          return { format: 'module', shortCircuit: true, source: patched };
        }
      }
      return nextLoad(url, context);
    },
  });
}
