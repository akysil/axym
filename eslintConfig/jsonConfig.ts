import json from '@eslint/json';
import { defineConfig } from 'eslint/config';

import { formatting } from './formatting.js';

export const jsonConfig = defineConfig([
    {
        extends: ['json/recommended', formatting],
        files: ['**/*.{json,jsonc}'],
        language: 'json/json',
        plugins: { json },
        rules: {
            'json/sort-keys': ['error', 'asc', { caseSensitive: false, natural: true }],
        },
    },
    {
        files: ['**/*.jsonc', '**/{tsconfig,jsconfig}*.json', '**/.vscode/*.json'],
        language: 'json/jsonc',
        languageOptions: { allowTrailingCommas: true },
    },
]);
