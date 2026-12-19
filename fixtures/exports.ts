import assert from 'node:assert/strict';
import { readFileSync, realpathSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

import { eslintConfig } from '@akysil/standards/eslint';
import { vitestConfig } from '@akysil/standards/vitest';
import { ESLint } from 'eslint';
import { globalIgnores } from 'eslint/config';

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

const eslint = new ESLint({ overrideConfig: eslintConfig, overrideConfigFile: true });
assert.equal(await eslint.isPathIgnored('example.json'), false);
assert.equal(await eslint.isPathIgnored('example.ts'), false);

const restored = new ESLint({
    overrideConfig: [...eslintConfig, globalIgnores(['!coverage/', '!dist/', '!package-lock.json'])],
    overrideConfigFile: true,
});
for (const file of ['coverage/index.html', 'dist/assets/main.css', 'package-lock.json']) {
    assert.equal(await eslint.isPathIgnored(file), true, file);
    assert.equal(await restored.isPathIgnored(file), false, file);
}
assert.equal(await eslint.isPathIgnored('src/dist/index.ts'), false);
