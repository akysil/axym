import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const samples = {
    'example.css': 'a{color:red}',
    'example.html': '<!doctype html><html lang="en"><head><title>Example</title></head><body></body></html>',
    'example.json': '{"item10":10,"item2":2}',
    'example.md': '#   Example',
    'example.ts': 'export interface Example{item10:string;item2:string;Alpha:string}\nconsole.log("ok")',
    'example.yaml': 'key:    value',
};
const cwd = mkdtempSync('lint-');
const eslint = join(process.cwd(), 'node_modules/.bin/eslint');
const files = Object.keys(samples);

function contents(): string[] {
    return files.map(file => readFileSync(join(cwd, file), 'utf8'));
}

try {
    writeFileSync(join(cwd, 'tsconfig.json'), '{"compilerOptions":{"strict":true}}');
    writeFileSync(join(cwd, 'eslint.config.mjs'), `
import { cssConfig, htmlConfig, jsonConfig, markdownConfig, typescriptConfig, ymlConfig } from '@akysil/standards/eslint';
export default [...typescriptConfig, ...cssConfig, ...htmlConfig, ...jsonConfig, ...markdownConfig, ...ymlConfig,
    { files: ['example.ts'], rules: { 'no-console': 'off' } }];
`);
    for (const [file, source] of Object.entries(samples)) writeFileSync(join(cwd, file), source);
    const result = spawnSync(eslint, ['--format', 'json', ...files], { cwd, encoding: 'utf8' });
    assert.equal(result.status, 1, result.stderr);
    const reports: { filePath: string; messages: { ruleId: string; severity: number }[] }[] = JSON.parse(result.stdout);
    assert.equal(reports.length, files.length);
    for (const { filePath, messages } of reports) {
        assert(messages.some(({ ruleId, severity }) => ruleId === 'prettier/prettier' && severity === 2), filePath);
    }
    execFileSync(eslint, ['--fix', ...files], { cwd, stdio: 'inherit' });
    const fixed = contents();
    assert.match(readFileSync(join(cwd, 'example.ts'), 'utf8'), /item2: string;\s+item10: string;/);
    execFileSync(eslint, ['--fix', ...files], { cwd, stdio: 'inherit' });
    assert.deepEqual(contents(), fixed);
    writeFileSync(join(cwd, 'example.ts'), 'export class Example { z = 1; a = 2; }');
    const unordered = spawnSync(eslint, ['example.ts'], { cwd, encoding: 'utf8' });
    assert.match(unordered.stdout, /@typescript-eslint\/member-ordering/);
} finally {
    rmSync(cwd, { force: true, recursive: true });
}
