import { ESLint } from 'eslint';
import { beforeEach, describe, expect, it } from 'vitest';

import { eslintConfig } from './eslintConfig.js';

let eslint: ESLint;

describe(eslintConfig, () => {
    beforeEach(() => {
        eslint = new ESLint({ fix: true, overrideConfig: eslintConfig(), overrideConfigFile: true });
    });

    it.each([
        ['coverage/', 'coverage/index.html'],
        ['dist/', 'dist/assets/main.css'],
        ['package-lock.json', 'package-lock.json'],
    ])('lets consumers restore %s', async (pattern, file) => {
        const local = new ESLint({ overrideConfig: eslintConfig({ ignores: [`!${pattern}`] }), overrideConfigFile: true });
        expect(await eslint.isPathIgnored(file)).toBe(true);
        expect(await local.isPathIgnored(file)).toBe(false);
    });

    it('adds local ignores without hiding nested source directories', async () => {
        const local = new ESLint({ overrideConfig: eslintConfig({ ignores: ['generated.json'] }), overrideConfigFile: true });
        expect(await local.isPathIgnored('generated.json')).toBe(true);
        expect(await local.isPathIgnored('dist/index.html')).toBe(true);
        expect(await local.isPathIgnored('src/dist/index.ts')).toBe(false);
        expect(await eslint.isPathIgnored('generated.json')).toBe(false);
    });

    it('applies a local rule only to matching files and keeps formatting', async () => {
        const local = new ESLint({
            fix: true,
            overrideConfig: eslintConfig({ overrides: [{ files: ['data.json'], rules: { 'json/sort-keys': 'off' } }] }),
            overrideConfigFile: true,
        });
        const input = '{"z":1,"a":2}';
        const [custom] = await local.lintText(input, { filePath: 'data.json' });
        const [standard] = await local.lintText(input, { filePath: 'other.json' });
        expect(custom.output).toMatch(/"z": 1,\s+"a": 2/);
        expect(standard.output).toMatch(/"a": 2,\s+"z": 1/);
    });

    it('sorts interface members naturally and destructured keys alphabetically', { timeout: 30000 }, async () => {
        const [result] = await eslint.lintFiles(['fixtures/eslint/example.ts']);
        expect(result.messages).toEqual([]);
        expect(result.output).toMatch(/item2: string;\s+item10: string;\s+Z: string;/);
        expect(result.output).toContain('read({ item10, item2 }');
    });

    it('still enforces class member order', { timeout: 30000 }, async () => {
        const [result] = await eslint.lintText('export class Example { z = 1; a = 2; }', { filePath: 'fixtures/eslint/example.ts' });
        expect(result.messages).toContainEqual(expect.objectContaining({ ruleId: '@typescript-eslint/member-ordering' }));
    });

    it.each(['example.jsonc', 'tsconfig.json', 'jsconfig.base.json', '.vscode/settings.json'])('accepts comments in %s', async (filePath) => {
        const [result] = await eslint.lintText('{ // Settings\n"item":true,}', { filePath });
        expect(result.messages).toEqual([]);
        expect(result.output).toContain('// Settings');
        expect(/,\s*}/.test(result.output ?? '')).toBe(filePath.endsWith('.jsonc'));
    });

    it('rejects comments in plain JSON', async () => {
        const [result] = await eslint.lintText('{ // Settings\n"item":true}', { filePath: 'example.json' });
        expect(result.fatalErrorCount).toBe(1);
    });
});
