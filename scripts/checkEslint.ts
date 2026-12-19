import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const commented = '{ // Settings\n"item":true,}';
const samples = {
    '.vscode/settings.json': commented,
    'example.css': 'a{color:red}',
    'example.html': '<!doctype html><html lang="en"><head><title>Example</title></head><body></body></html>',
    'example.json': '{"item10":10,"item2":2}',
    'example.jsonc': commented,
    'example.md': '#   Example',
    'example.ts':
        'export interface Example{item10:string;item2:string;Alpha:string}\nexport function read({item2,item10}:{item10:string;item2:string}):string{return item2+item10}\nconsole.log("ok")',
    'example.yaml': 'key:    value',
    'jsconfig.base.json': commented,
    'tsconfig.json': '{ // Project settings\n"compilerOptions":{"strict":true,},}',
};
const cwd = mkdtempSync('lint-');
const eslint = join(process.cwd(), 'node_modules/eslint/bin/eslint.js');
const files = Object.keys(samples);

function contents(): string[] {
    return files.map((file) => readFileSync(join(cwd, file), 'utf8'));
}

try {
    mkdirSync(join(cwd, '.vscode'));
    writeFileSync(
        join(cwd, 'eslint.config.mjs'),
        `
import { eslintConfig } from '@akysil/standards/eslint';
import { defineConfig } from 'eslint/config';
export default defineConfig([eslintConfig, { files: ['example.ts'], rules: { 'no-console': 'off' } }]);
`,
    );
    for (const [file, source] of Object.entries(samples)) writeFileSync(join(cwd, file), source);
    const config = JSON.parse(execFileSync(process.execPath, [eslint, '--print-config', 'example.ts'], { cwd, encoding: 'utf8' })) as { rules: Record<string, unknown> };
    assert.deepEqual(config.rules['prettier/prettier'], [
        2,
        { endOfLine: 'auto', printWidth: 175, singleQuote: true, tabWidth: 4, trailingComma: 'all' },
        { usePrettierrc: false },
    ]);
    const result = spawnSync(process.execPath, [eslint, '--format', 'json', ...files], { cwd, encoding: 'utf8' });
    assert.equal(result.status, 1, result.stderr);
    const reports = JSON.parse(result.stdout) as { filePath: string; messages: { ruleId: string; severity: number }[] }[];
    assert.equal(reports.length, files.length);
    for (const { filePath, messages } of reports) {
        assert(
            messages.some(({ ruleId, severity }) => ruleId === 'prettier/prettier' && severity === 2),
            filePath,
        );
    }
    execFileSync(process.execPath, [eslint, '--fix', ...files], { cwd, stdio: 'inherit' });
    const fixed = contents();
    assert.match(readFileSync(join(cwd, 'example.jsonc'), 'utf8'), /true,\s*}/);
    for (const file of ['tsconfig.json', 'jsconfig.base.json', '.vscode/settings.json']) {
        assert.doesNotMatch(readFileSync(join(cwd, file), 'utf8'), /,\s*}/);
    }
    const sourceText = readFileSync(join(cwd, 'example.ts'), 'utf8');
    assert(sourceText.includes("console.log('ok');"));
    assert.match(sourceText, /\n {4}item2: string;\s+item10: string;/);
    execFileSync(process.execPath, [eslint, '--fix', ...files], { cwd, stdio: 'inherit' });
    assert.deepEqual(contents(), fixed);
    assert.match(sourceText, /read\(\{ item10, item2 \}/);
    assert.match(readFileSync(join(cwd, 'example.json'), 'utf8'), /"item2".*"item10"/s);

    const failures = {
        'example.css': ['a {}', 'css/no-empty-blocks'],
        'example.html': ['<img>', '@html-eslint/require-img-alt'],
        'example.json': [samples['example.json'], 'json/sort-keys'],
        'example.md': ['# Title\n\n### Skip', 'markdown/heading-increment'],
        'example.ts': ['export class Example { z = 1; a = 2; }', '@typescript-eslint/member-ordering'],
        'example.yaml': ['value:', 'yml/no-empty-mapping-value'],
    };
    for (const [file, [source]] of Object.entries(failures)) writeFileSync(join(cwd, file), source);
    const invalid = spawnSync(process.execPath, [eslint, ...files], { cwd, encoding: 'utf8' });
    assert.equal(invalid.status, 1, invalid.stderr);
    for (const [, rule] of Object.values(failures)) assert(invalid.stdout.includes(rule), invalid.stdout);
    writeFileSync(join(cwd, 'strict.json'), commented);
    const strict = spawnSync(process.execPath, [eslint, '--format', 'json', 'strict.json'], { cwd, encoding: 'utf8' });
    assert.equal(strict.status, 1, strict.stderr);
    const [report] = JSON.parse(strict.stdout) as { fatalErrorCount: number }[];
    assert.equal(report.fatalErrorCount, 1);
} finally {
    rmSync(cwd, { force: true, recursive: true });
}
