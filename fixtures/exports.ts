import assert from 'node:assert/strict';
import { readFileSync, realpathSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import { eslintConfig } from '@akysil/standards/eslint';
import { vitestConfig } from '@akysil/standards/vitest';
import { ESLint } from 'eslint';

const root = join(realpathSync('.'), 'node_modules/@akysil/standards');
const { peerDependencies, peerDependenciesMeta } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
    peerDependencies: Record<string, string>;
    peerDependenciesMeta: Record<string, { optional: boolean }>;
};
assert.deepEqual(Object.keys(peerDependencies).sort(), ['@vitest/coverage-v8', 'eslint', 'typescript', 'vitest']);
assert.deepEqual(peerDependenciesMeta, { '@vitest/coverage-v8': { optional: true }, vitest: { optional: true } });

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
for (const path of ['tsconfig.json', 'eslint', 'vitest', ...documents.map((doc) => `docs/${doc}.md`)]) {
    const resolved = realpathSync(fileURLToPath(import.meta.resolve(`@akysil/standards/${path}`)));
    assert(resolved.startsWith(root + sep), resolved);
    if (path.endsWith('.md')) {
        assert.equal(resolved, join(root, path));
        assert(readFileSync(resolved, 'utf8').trim(), path);
    }
}
const [setup] = vitestConfig.test.setupFiles;
assert(realpathSync(setup).startsWith(root + sep), setup);

const eslint = new ESLint({ overrideConfig: eslintConfig(), overrideConfigFile: true });
assert.equal(await eslint.isPathIgnored('example.json'), false);
assert.equal(await eslint.isPathIgnored('example.ts'), false);

for (const [pattern, file] of Object.entries({ 'coverage/': 'coverage/index.html', 'dist/': 'dist/assets/main.css', 'package-lock.json': 'package-lock.json' })) {
    const restored = new ESLint({ overrideConfig: eslintConfig({ ignores: [`!${pattern}`] }), overrideConfigFile: true });
    assert.equal(await eslint.isPathIgnored(file), true, file);
    assert.equal(await restored.isPathIgnored(file), false, file);
}
assert.equal(await eslint.isPathIgnored('src/dist/index.ts'), false);

const local = new ESLint({
    overrideConfig: eslintConfig({ ignores: ['generated.json'], overrides: [{ files: ['*.json'], rules: { 'json/sort-keys': 'off' } }] }),
    overrideConfigFile: true,
});
assert.equal(await local.isPathIgnored('generated.json'), true);
assert.equal(await local.isPathIgnored('dist/assets/main.css'), true);
assert.equal(await local.isPathIgnored('package-lock.json'), true);
assert.equal(await local.isPathIgnored('coverage/index.html'), true);

const source = '{"z": 1, "a": 2}';
const [standard] = await eslint.lintText(source, { filePath: 'example.json' });
const [custom] = await local.lintText(source, { filePath: 'example.json' });
assert(standard.messages.some(({ ruleId }) => ruleId === 'json/sort-keys'));
assert(!custom.messages.some(({ ruleId }) => ruleId === 'json/sort-keys'));
assert(custom.messages.some(({ ruleId }) => ruleId === 'prettier/prettier'));
