import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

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

describe('installed package', () => {
    it.each(documents)('exports %s', (name) => {
        const path = `docs/${name}.md`;
        const file = fileURLToPath(import.meta.resolve(`@akysil/standards/${path}`));
        expect(realpathSync(file)).toBe(join(import.meta.dirname, 'node_modules/@akysil/standards', path));
        expect(readFileSync(file, 'utf8').trim()).not.toBe('');
    });

    it('reports and fixes each language in one pass', { timeout: 60000 }, () => {
        const cwd = join(import.meta.dirname, 'fixtures/eslint');
        const files = ['css', 'html', 'json', 'md', 'ts', 'yaml'].map((extension) => `example.${extension}`);
        const eslint = [join(import.meta.dirname, 'node_modules/eslint/bin/eslint.js'), '--config', 'config.mjs', ...files];
        const result = spawnSync(process.execPath, [...eslint, '--format', 'json'], { cwd, encoding: 'utf8' });
        expect(result.status).toBe(1);
        const reports = JSON.parse(result.stdout) as ESLint.LintResult[];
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
        const cwd = join(import.meta.dirname, 'fixtures/thresholds');
        const vitest = [join(import.meta.dirname, 'node_modules/vitest/vitest.mjs'), 'run', 'src/sign.test.ts'];
        const options = { cwd, encoding: 'utf8' } as const;
        const partial = spawnSync(process.execPath, vitest, options);
        expect(partial.status).toBe(1);
        expect(partial.stdout + partial.stderr).toMatch(/Coverage for branches .*does not meet global threshold \(100%\)/);
        const relaxed = [...vitest, '--config', 'override.ts'];
        execFileSync(process.execPath, relaxed, options);
        copyFileSync(join(cwd, '../vitest/report.ts'), join(cwd, 'src/report.ts'));
        const untested = spawnSync(process.execPath, relaxed, options);
        expect(untested.status).toBe(1);
        expect(untested.stdout).toContain('report.ts');
        for (const metric of ['lines', 'functions', 'statements']) {
            expect(untested.stdout + untested.stderr).toMatch(new RegExp(`Coverage for ${metric} .*does not meet global threshold \\(100%\\)`));
        }
    });
});
