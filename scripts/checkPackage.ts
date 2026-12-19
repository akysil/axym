import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';

import manifest from '../package.json' with { type: 'json' };

const { license, name, version } = manifest;
const archive = `akysil-standards-${version}.tgz`;
const files = execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).trim().split('\n');
const docs = readdirSync('docs', { encoding: 'utf8', recursive: true }).filter(path => path.endsWith('.md'));

assert.equal(name, '@akysil/standards');
assert.equal(license, 'MIT');
assert.deepEqual(files.sort(), ['package/LICENSE', 'package/README.md', 'package/package.json', ...docs.map(path => `package/docs/${path}`)].sort());
for (const path of docs) {
    assert.equal(import.meta.resolve(`${name}/docs/${path}`), new URL(`../docs/${path}`, import.meta.url).href);
}
