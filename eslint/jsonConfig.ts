import json from '@eslint/json';
import { defineConfig } from 'eslint/config';

import { formatting } from './formatting.js';

export const jsonConfig = defineConfig([
    {
        extends: ['json/recommended', formatting],
        files: ['**/*.json'],
        language: 'json/json',
        plugins: { json },
        rules: {
            'json/sort-keys': ['error', 'asc', { caseSensitive: false, natural: true }],
        },
    },
]);
