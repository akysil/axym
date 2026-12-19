import html from '@html-eslint/eslint-plugin';
import { defineConfig } from 'eslint/config';

import { formatting } from './formatting.js';

export const htmlConfig = defineConfig([
    {
        extends: [html.configs['flat/recommended'], formatting],
        files: ['**/*.html'],
        rules: {
            '@html-eslint/attrs-newline': 'off', // Prettier formats
            '@html-eslint/element-newline': 'off',
            '@html-eslint/indent': 'off',
            '@html-eslint/no-extra-spacing-tags': 'off',
            '@html-eslint/quotes': 'off',
            '@html-eslint/require-closing-tags': 'off',
        },
    },
]);
