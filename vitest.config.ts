import { vitestConfig } from '@akysil/standards/vitest';

const { test } = vitestConfig;

export default {
    ...vitestConfig,
    test: { ...test, coverage: { ...test.coverage, include: ['vitestConfig.ts'] }, include: ['*.test.ts'] },
};
