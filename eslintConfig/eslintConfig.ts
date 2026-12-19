import { defineConfig, globalIgnores } from 'eslint/config';

import { cssConfig } from './cssConfig.js';
import { htmlConfig } from './htmlConfig.js';
import { jsonConfig } from './jsonConfig.js';
import { markdownConfig } from './markdownConfig.js';
import { typescriptConfig } from './typescriptConfig.js';
import { ymlConfig } from './ymlConfig.js';

export const eslintConfig = defineConfig([
    globalIgnores(['coverage/', 'dist/', 'package-lock.json']),
    typescriptConfig,
    cssConfig,
    htmlConfig,
    jsonConfig,
    markdownConfig,
    ymlConfig,
]);
