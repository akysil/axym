import { vitestConfig } from '@akysil/standards/vitest';
import { mergeConfig } from 'vitest/config';

export default mergeConfig(vitestConfig, {
    test: {
        coverage: { include: ['vitest/report.ts'] },
        globals: false,
        include: ['consumer.test.ts', 'vitest/*.test.ts'],
        setupFiles: ['./vitest/local.ts'],
    },
});
