import { ConfigObject, defineConfig, globalIgnores } from 'eslint/config';

import { cssConfig } from './cssConfig.js';
import { htmlConfig } from './htmlConfig.js';
import { jsonConfig } from './jsonConfig.js';
import { markdownConfig } from './markdownConfig.js';
import { typescriptConfig } from './typescriptConfig.js';
import { ymlConfig } from './ymlConfig.js';

type Props = {
    ignores?: readonly string[];
    overrides?: Parameters<typeof defineConfig>;
};

export function eslintConfig({ ignores = [], overrides = [] }: Props = {}): ConfigObject[] {
    return defineConfig([
        globalIgnores(['.changeset/', 'coverage/', 'dist/', 'CHANGELOG.md', 'package-lock.json', ...ignores]),
        typescriptConfig,
        cssConfig,
        htmlConfig,
        jsonConfig,
        markdownConfig,
        ymlConfig,
        ...overrides,
    ]);
}
