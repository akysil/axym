import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdtempSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { ESLint } from 'eslint';
import { describe, expect, it, onTestFinished } from 'vitest';

const documents = [
    'consumption',
    'contributing',
    'conventions',
    'testing',
    'decisions/0001-package',
    'decisions/0002-baseline',
    'decisions/0003-authority',
    'decisions/0004-consumption',
    'decisions/0005-release',
    'decisions/0006-validation',
    'decisions/0007-independence',
    'decisions/0008-tooling-defaults',
    'decisions/0009-project-layout',
];

function copySample({ name }: { name: string }): string {
    const cwd = mkdtempSync(join(import.meta.dirname, 'sample-'));
    onTestFinished(() => rmSync(cwd, { force: true, recursive: true }));
    cpSync(join(import.meta.dirname, name), cwd, { recursive: true });
    return cwd;
}

function failure({ args, cwd }: { args: string[]; cwd: string }): { stderr: string; stdout: string } {
    const { error, status, stderr, stdout } = spawnSync(process.execPath, args, { cwd, encoding: 'utf8' });
    if (error) throw error;
    if (status !== 1) throw new Error(`Expected exit 1, got ${status}\n${stderr}${stdout}`);
    return { stderr, stdout };
}

describe('installed package', () => {
    it.each(documents)('exports %s', (name) => {
        const path = `docs/${name}.md`;
        const file = fileURLToPath(import.meta.resolve(`@akysil/standards/${path}`));
        expect(realpathSync(file)).toBe(join(import.meta.dirname, 'node_modules/@akysil/standards', path));
        expect(readFileSync(file, 'utf8').trim()).not.toBe('');
    });

    it('reports and fixes each language in one pass', { timeout: 60000 }, () => {
        const cwd = copySample({ name: 'eslint' });
        const files = ['css', 'html', 'json', 'md', 'ts', 'yaml'].map((extension) => `example.${extension}`);
        const eslint = [join(import.meta.dirname, 'node_modules/eslint/bin/eslint.js'), '--config', 'config.mjs', ...files];
        const reports = JSON.parse(failure({ args: [...eslint, '--format', 'json'], cwd }).stdout) as ESLint.LintResult[];
        expect(reports).toHaveLength(files.length);
        for (const { messages } of reports) {
            expect(messages).toContainEqual(expect.objectContaining({ ruleId: 'prettier/prettier', severity: 2 }));
        }
        const fix = [...eslint, '--fix'];
        execFileSync(process.execPath, fix, { cwd });
        const fixed = new Map(files.map((file) => [file, readFileSync(join(cwd, file), 'utf8')]));
        expect(fixed.get('example.json')).toMatch(/"z": 1,\s+"a": 2/);
        execFileSync(process.execPath, fix, { cwd });
        for (const [file, contents] of fixed) expect(readFileSync(join(cwd, file), 'utf8')).toBe(contents);
    });

    it('relaxes only the selected coverage threshold', { timeout: 60000 }, () => {
        const cwd = copySample({ name: 'thresholds' });
        const vitest = [join(import.meta.dirname, 'node_modules/vitest/vitest.mjs'), 'run', 'src/sign.test.ts'];
        expect(failure({ args: vitest, cwd }).stderr).toMatch(/Coverage for branches .*does not meet global threshold \(100%\)/);
        const relaxed = [...vitest, '--config', 'override.ts'];
        execFileSync(process.execPath, relaxed, { cwd });
        copyFileSync(join(cwd, '../vitest/report.ts'), join(cwd, 'src/report.ts'));
        const untested = failure({ args: relaxed, cwd });
        expect(untested.stdout).toContain('report.ts');
        for (const metric of ['lines', 'functions', 'statements']) {
            expect(untested.stderr).toMatch(new RegExp(`Coverage for ${metric} .*does not meet global threshold \\(100%\\)`));
        }
    });
});
