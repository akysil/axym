import assert from 'node:assert/strict';

import { vitestConfig } from '@akysil/standards/vitest';
import { mergeConfig } from 'vitest/config';

const config = mergeConfig(vitestConfig, {
    root: import.meta.dirname,
    test: { globals: false, include: ['*.test.ts'], setupFiles: ['./local.ts'] },
});

assert.equal(config.test.setupFiles.length, 2);
export default config;
