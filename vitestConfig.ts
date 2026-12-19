import { fileURLToPath } from 'node:url';

import type { ViteUserConfig } from 'vitest/config';

export const vitestConfig = {
    test: {
        coverage: {
            enabled: true,
            include: ['src/**/*.{ts,tsx,mts,cts}'],
            thresholds: { branches: 100, functions: 100, lines: 100, statements: 100 },
        },
        globals: true,
        restoreMocks: true,
        sequence: { setupFiles: 'list' },
        setupFiles: [fileURLToPath(new URL('./setup.js', import.meta.url))],
    },
} satisfies ViteUserConfig;
