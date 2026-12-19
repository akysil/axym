import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';

import manifest from '../package.json' with { type: 'json' };

const { license, name } = manifest;
const [{ files }] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json'], { encoding: 'utf8' })) as [{ files: { path: string }[] }];
const docs = readdirSync('docs', { encoding: 'utf8', recursive: true }).filter((path) => path.endsWith('.md'));

const modules = ['cssConfig', 'eslintConfig', 'formatting', 'htmlConfig', 'index', 'jsonConfig', 'markdownConfig', 'typescriptConfig', 'ymlConfig'];
const tooling = [...modules.map((file) => `eslintConfig/${file}`), 'setup', 'vitestConfig'].flatMap((file) => [`dist/${file}.js`, `dist/${file}.d.ts`]);

assert.equal(name, '@akysil/standards');
assert.equal(license, 'MIT');
assert.equal(manifest.private, true);
assert.deepEqual(
    files.map(({ path }) => path).sort(),
    ['CHANGELOG.md', 'LICENSE', 'README.md', 'compiler.json', 'package.json', ...tooling, ...docs.map((path) => `docs/${path}`)].sort(),
);
assert.equal(import.meta.resolve(`${name}/tsconfig.json`), new URL('../compiler.json', import.meta.url).href);
assert.equal(import.meta.resolve(`${name}/eslint`), new URL('../dist/eslintConfig/index.js', import.meta.url).href);
assert.equal(import.meta.resolve(`${name}/vitest`), new URL('../dist/vitestConfig.js', import.meta.url).href);
for (const path of docs) {
    assert.equal(import.meta.resolve(`${name}/docs/${path}`), new URL(`../docs/${path}`, import.meta.url).href);
}
