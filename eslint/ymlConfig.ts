import { defineConfig } from 'eslint/config';
import yml from 'eslint-plugin-yml';

import { formatting } from './formatting.js';

export const ymlConfig = defineConfig([
    {
        extends: [yml.configs['flat/recommended'], yml.configs['flat/prettier'], formatting],
        files: ['**/*.{yaml,yml}'],
    },
]);
