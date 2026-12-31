import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { globSync } from 'node:fs';

import manifest from '../package.json' with { type: 'json' };

const { license, name } = manifest;
const [, , archive] = process.argv;
assert.ok(archive, 'Usage: node scripts/checkPackage.ts <archive.tgz>');
const files = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).trimEnd().split('\n');
const decisions = globSync('decisions/*.md', { cwd: 'docs' }).sort();
const docs = ['consumption.md', 'contributing.md', 'conventions.md', 'testing.md', ...decisions];

const modules = [
    'cssConfig',
    'eslintConfig',
    'formatting',
    'htmlConfig',
    'index',
    'jsonConfig',
    'markdownConfig',
    'rules/importThroughBarrel',
    'rules/index',
    'rules/matchFileName',
    'rules/tsdocSyntax',
    'typescriptConfig',
    'ymlConfig',
];
const tooling = [...modules.map((file) => `eslintConfig/${file}`), 'vitestConfig/index', 'vitestConfig/setup', 'vitestConfig/vitestConfig'].flatMap((file) => [
    `dist/${file}.js`,
    `dist/${file}.d.ts`,
]);

assert.equal(name, 'axym');
assert.equal(license, 'MIT');
assert.equal(manifest.private, false);
for (const [index, path] of decisions.entries()) {
    const number = String(index + 1).padStart(4, '0');
    assert.ok(path.startsWith(`decisions/${number}-`), `Expected ADR ${number}, found ${path}`);
}
assert.deepEqual(
    files.sort(),
    ['CHANGELOG.md', 'LICENSE', 'README.md', 'compiler.json', 'dist/eslintConfig/markdown.LICENSE.md', 'package.json', ...tooling, ...docs.map((path) => `docs/${path}`)]
        .map((path) => `package/${path}`)
        .sort(),
);
assert.equal(import.meta.resolve(`${name}/tsconfig.json`), new URL('../compiler.json', import.meta.url).href);
assert.equal(import.meta.resolve(`${name}/eslint`), new URL('../dist/eslintConfig/index.js', import.meta.url).href);
assert.equal(import.meta.resolve(`${name}/vitest`), new URL('../dist/vitestConfig/index.js', import.meta.url).href);
assert.equal(import.meta.resolve(`${name}/docs/conventions.md`), new URL('../docs/conventions.md', import.meta.url).href);
