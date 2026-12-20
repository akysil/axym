import { fileURLToPath } from 'node:url';

import type { ViteUserConfig } from 'vitest/config';

export const vitestConfig = {
    test: {
        coverage: {
            enabled: true,
            include: ['src/**/*.{ts,tsx,mts,cts}'],
            provider: 'v8',
            thresholds: { branches: 100, functions: 100, lines: 100, statements: 100 },
        },
        globals: true,
        isolate: true,
        mockReset: true,
        restoreMocks: true,
        sequence: { setupFiles: 'list' },
        setupFiles: [fileURLToPath(new URL('./setup.js', import.meta.url))],
        unstubEnvs: true,
        unstubGlobals: true,
    },
} satisfies ViteUserConfig;
