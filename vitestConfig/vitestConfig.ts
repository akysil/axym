import { fileURLToPath } from 'node:url';

import { mergeConfig, type ViteUserConfig } from 'vitest/config';

interface Options {
    overrides?: ViteUserConfig;
    sources?: readonly string[];
}

export function vitestConfig({ overrides = {}, sources = ['src/**/*.{ts,tsx,mts,cts}'] }: Options = {}): ViteUserConfig {
    const defaults: ViteUserConfig = {
        test: {
            coverage: {
                enabled: true,
                include: [...sources],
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
    };

    return mergeConfig(defaults, overrides);
}
