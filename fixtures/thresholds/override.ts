import { vitestConfig } from '@akysil/standards/vitest';
import { mergeConfig } from 'vitest/config';

export default mergeConfig(vitestConfig, { test: { coverage: { thresholds: { branches: 50 } } } });
