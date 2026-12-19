import assert from 'node:assert/strict';

import { vitestConfig } from '@akysil/standards/vitest';
import { mergeConfig, type ViteUserConfig } from 'vitest/config';

assert.equal(vitestConfig.test.globals, true);

const config: ViteUserConfig = mergeConfig(vitestConfig, {
    root: import.meta.dirname,
    test: { globals: false, include: ['*.test.ts'], setupFiles: ['./local.ts'] },
});

assert(config.test?.coverage);
config.test.coverage.include = ['report.ts'];

assert(Array.isArray(config.test.setupFiles));
assert.equal(config.test.setupFiles.length, 2);
export default config;
