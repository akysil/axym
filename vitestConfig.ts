import { fileURLToPath } from 'node:url';

import type { ViteUserConfig } from 'vitest/config';

export const vitestConfig = {
    test: {
        globals: true,
        restoreMocks: true,
        sequence: { setupFiles: 'list' },
        setupFiles: [fileURLToPath(new URL('./setup.js', import.meta.url))],
    },
} satisfies ViteUserConfig;
