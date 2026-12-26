import { type ConfigObject, defineConfig, globalIgnores } from 'eslint/config';

import { cssConfig } from './cssConfig.js';
import { htmlConfig } from './htmlConfig.js';
import { jsonConfig } from './jsonConfig.js';
import { markdownConfig } from './markdownConfig.js';
import { typescriptConfig } from './typescriptConfig.js';
import { ymlConfig } from './ymlConfig.js';

interface Options {
    ignores?: readonly string[];
    overrides?: Parameters<typeof defineConfig>;
}

export function eslintConfig({ ignores = [], overrides = [] }: Options = {}): ConfigObject[] {
    return defineConfig([
        // Matches only the files Changesets reads as entries.
        globalIgnores(['.changeset/{,pre/}!(.*|AGENTS|CLAUDE|GEMINI|[Rr][Ee][Aa][Dd][Mm][Ee]).md', 'coverage/', 'dist/', 'CHANGELOG.md', 'package-lock.json', ...ignores]),
        typescriptConfig,
        cssConfig,
        htmlConfig,
        jsonConfig,
        markdownConfig,
        ymlConfig,
        ...overrides,
    ]);
}
