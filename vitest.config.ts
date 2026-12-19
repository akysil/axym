import { vitestConfig } from '@akysil/standards/vitest';
import { mergeConfig } from 'vitest/config';

const { test } = vitestConfig;

export default mergeConfig(
    { ...vitestConfig, test: { ...test, coverage: { ...test.coverage, include: ['eslintConfig/*.ts', 'fixtures/vitest/report.ts'] } } },
    { test: { globals: false, include: ['*.test.ts', 'eslintConfig/*.test.ts', 'fixtures/vitest/*.test.ts'], setupFiles: ['./fixtures/vitest/local.ts'] } },
);
