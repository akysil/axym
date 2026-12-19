import { describe, expect, it } from 'vitest';
import { mergeConfig } from 'vitest/config';

import { vitestConfig } from './vitestConfig.js';

describe('vitestConfig', () => {
    it('requires full coverage by default', () => {
        expect(vitestConfig.test.coverage).toStrictEqual({
            enabled: true,
            include: ['src/**/*.{ts,tsx,mts,cts}'],
            thresholds: { branches: 100, functions: 100, lines: 100, statements: 100 },
        });
    });

    it('accepts a local threshold without relaxing the others', () => {
        const config = mergeConfig(vitestConfig, { test: { coverage: { thresholds: { branches: 90 } } } });
        expect(config).toMatchObject({ test: { coverage: { thresholds: { branches: 90, functions: 100, lines: 100, statements: 100 } } } });
    });
});
