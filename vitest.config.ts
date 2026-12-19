import { vitestConfig } from '@akysil/standards/vitest';
import { mergeConfig } from 'vitest/config';

export default mergeConfig(vitestConfig, { test: { include: ['*.test.ts', 'eslint/**/*.test.ts'] } });
