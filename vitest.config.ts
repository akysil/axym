import { vitestConfig } from '@akysil/standards/vitest';

const { test } = vitestConfig;

export default {
    ...vitestConfig,
    test: { ...test, coverage: { ...test.coverage, include: ['eslintConfig/*.ts'] }, include: ['*.test.ts', 'eslintConfig/*.test.ts'] },
};
